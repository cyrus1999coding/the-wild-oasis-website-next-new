# Different Types of SSR Static vs. Dynamic Rendering

2 Types of `Server-Side Rendering` that exist in Next.js :

1. Static
2. Dynamic Rendering

## `Overview` of how Rendering happens in Next.js :

- Next.js is a Raect Framework, So rendering is done by React. following the riles we learned earlier .

- We talked about `Server-Side Rendering` in geenral and how `Server Components` are Rendered .

- 🧠 Both `Server Components` & `Client Components` are Rendered on the `Server` on the  
  `Initial page render` .  
  How does Next.js fits into this picture ❔  
  💡 Next.js uses the `React` & `ReactDom` Libraries in order to render each Route one by one on the `Server` .  
  or in other words 🔑 `Next.js split the Rendering work bu Route` .  
  `Each Route can be rendered in a differnet way` .

- `Each Route` can eighter be `Static` ( also called 🔑`pre-rendered` ) or `Dynamic` .  
  What matter is that :  
  ⛔ it's not the entire app that is eighter render `Statically` or `Dynamically`  
  ✅ But `each Route individually` .

- beside these `2 rendering Strategies` → `Statically` or `Dynamically`  
  Also there is one that basically mixes thease two → 🔑`Partial Pre-Rendering (PPR)`  
  Mixing `Statically` ➕ `Dynamically` in the same `Route` .

## 🚩 `Static VS. Dynamic Rendering`

`Static Rendering` :

- The `HTML` for the Route is generated at `build time` or `periodically in the background be re-fetching data` (🔑`ISR`) , means that the markup is rendered whenever we run  
  the `build` command in our next.js app .  
  So basically it's the developer who triggers the Rendering .

- Special Flavor of `Static Rendering` → 🔑`Incremental Static Regeneration` .  
  Fancy of saying a Route can be `Re-rendered periodically` in the background basically  
  By `Re-fetching` the `Route`'s Data from time to time .

- 🔑 Basically `Static Rendering` means `Rendered just Once at the build time`  
  This is usefful whenever the Data for the `Route` :
  - ⛔ Doesn't change very often
  - ⛔ It's not personalized to the User

- 🔑 `By default` in Next.js all Routes are Rendered `Statically`  
  Even when the `page` Component or `another Component in the` Tree `Fetches some Data`  
  It's only under certain conditions that we explore, that Next.js Switch the `Route` to  
  `Dynamic Rendering` .  
  🧠🚀 The idea behind this that the `Static Pages` are way faster because :
  - 🟩 They're already been `Pre-generated`, and don't need to be `Re-build` for exevery Request which saves time and resources .
  - 🟩 `Static Assests` like these, can very easily be `hosted` on a so-called 🔑`CDN` ( Content Delivery Netweork )  
    This is what `happens Automatically` for each `Route` when we `deploay out Next.js app to Vercel`

- 🔑 In certain situations where `we don't have no Personized User at all`, `All Routes in the app might actually be Static` .  
  In this case the Entire app can be exported a 🔑`Static Site` in a Process that we call  
  🔑 `Static Site Genration ( SSG )` .

`Dyanmic Rendering` :

- The `HTML` is generated at `Request Time` ( for each new Request reaches the `Server` ) .  
  Or in other words the `Server` `Renders a new version` of the `page` for `each Request` thats hits the `Server` .

- In this strategy it's the User who is triggers the Rendering make sense if :
  - ✅ The `Data change frequently`
  - ✅ and is `Personalized` to the User
  - 👀 A good example would be she shopping cart because each user will have a differnet  
    Shopping Cart .
  - `Dyanmic Rendering` is also necessary whenever Rendering a Route requires the information  
    🔑 That `depends` on the `Request` Itself for example :
    - The `SearchParams` from the `URL`, `Coockie` or something like a `header`

- A `Route Automatically Switches to Dynamic` in certain conditions

- Each `Dynamic Route` `when depload to Vercel` `will automatically become 🔑 Serverless Function`

When exactly Next.js Switches a `Route` from `Static` to `Dynamic Rendering` ❔  
💡 :

- Usually developers don't directly choose whether a `Route` should be `Static` or `Dynamic` .  
  Next.js will 🔑`Automatically switch to Dynamic Rendering` in the floowing scenarios :
  1. The `Route contains 1 or more Dynamic Segments`, Which means that the corresponding `page` 🔑 uses  
     The `Params` Prop in order to Render some Data `that depends on the Dynamic Segments` .  
     This `Dynamic Segments` can 🔑`only be known at Request Time` therefore the `Route` needs to become `Dynamic` .
  2. The `Route` `page` Component `reads` some 🔑`SearchParam` or also called 🔑`QueryParams` from the URL  
     👀 : /product`?quantity=23`
  3. If any of the `Route`'s Server Components `reads` incoming `headers()` or `cookies()`  
     The `Route` will also be switched to `Dynamic Rendering` as well .
  4. An 🔑`Un-chached Data Request` in any of the `Server Components` that are part of the  
      `Routes Component Tree` .  
      🔑 This `Caching` Behavior is somehting that we can influence .  
      Means that we can basically `force Next.js` 🔑`to Render a Route Dynamically` by  
     🔑 `manipulating the way Fetch Requests are cached`

- The `SearchParam`, `headers()` or `cookies()` ⛔ `can not be known by Next.js at Build time`  
  They `depend inherently` on the `Incoming Request` .  
  which means that a `Route` must be Rendered a new for each of these `incoming Requests` which is  
  Exactly what `Dynamic Rendering` does .

- We can `force` Next.js to render a Route Dynamically
  - `export const dynamic = 'force-dynamic';` → from page.js
  - `export const revalidate = 0;` → from page.js
  - `{ cache: 'no-store' }` → added to a `fetch` Request in any of the 🔑`Route's Server Components`  
    ( Myself ) : Route's Server Components is kind important .
  - `noStore()` → in any of the `Route's Server Components`

## Some `Terminalogy` we might need

`CDN` ( Content Delivery Network) :

- A network of Servers locaated around the globe that `cache` and deliver website's `Static Content`  
  ( HTML, CSS, JS, images ) from as close as possible to each user .

- 🚀 Advantage is all these Data doesn't need to travel the planet from the `Website Host` to the User  
  Because it's come from a `Server that physically closest to the User` .  
  Like `Vercel`, `Netlify` or `Render.com` will automatically Host all our `website's Static Assests` on a `Global CDN` .

`Serverless Function`:

- Is related to `Serverless Computing` :  
  In a 🔑 `Serverless Computing` Model, We can run `application code` usually `back-end` code  
  `Without managing the Sever ourselves` .  
  Instead we can run `single functions` on a 🔑`Cloud Provider` like → `AWS` Or `Vervel` Or ...  
  And we call this functions → `Serverless Function`  
  So in these Model the `Server is initialized and active` only `for the duration that the Serverless Function is running` .  
  So this is very differnet from a `Traditional node.js app` where the Server is always running and never stops .  
  This is Relevant to us because when we deploy our Website to `Vercel`  
  🔑 Each `Dynamic Route` will Become a `Serverless Function` What this means is that :
  - Our `Next.js app` is ⛔ `not simply 1 huge Node.js app` that's running on a `Server` .
  - ✅ Instead a collection of `Sevrerless Function`s with the `Server`s `Automatically managed by Vercel` if we deploy the app in that .  
    👀 : if one of our `Routes gets Huge sudden boost in traffic`, 🚀 `Vercel will Automatically` Provide more Resources for that `Serverless Function` in order to handle all that additional load .
  - If we have only `Static Routes`, then none of these applies because in that case :
    - All of these `Static Routes` will simply be `build on build time`
    - and `then be Hosted on a CDN` as we learned .

🔑`Edge` :

- We can of the `Edge` as anything that happens as close as possible to the User .
- 🔑 a `CDN` is definitely part of the `Edge Network` because files are indead located as close as possible to each User .
- However There is also a 🔑`Serverless Edge Computing` :
  - Simply a `Serverless Computing` that ⛔ doesn't happepn on `Big Server` like it usually does .
  - ✅ Instead o Network that distributed around the Globe, So that the `computing` ( Or `running the Sevrerless function` ) can happen as close as possible to the User .
  - Essentially we can thing of 🔑`Edge Computing` as `CDN` but for 🔑 Running code in the form of `Serverless Functions` .
  - This is important because if we choose deploy our app to `Vercel` we can select  
    🚀 `Certain Dynamic Route` to Run on the `Edge` so that become even faster ( Becasue they run closer to the User )

🔑`ISR` :

- A Next.js Feature that allows Developers to `Re-fetch` and `Update the Content` of a 🔑`Static Page`  
  in the `Background` without the User ever noticing `long after the Origianl Website has been built and deployed` .

- This happens ny 🔑`Re-fetching` the `Data of a Certain Component` Or of `an Entire Route` after  
  A 🔑 `ceratin Interval` that we can define in our code has passed .
