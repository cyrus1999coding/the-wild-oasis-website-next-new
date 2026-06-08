# What are React Server Components (RSC – Part 1)

## 100% `Client-Side`

- In `React applications` we can imagine `UI is a function` (`UI = f(state)`) of `state` changing over time.

- We hack this idea a bit, by also storing the `Fetched Data` in `state`.

| 100% `Client-Side`                 | `Pros` | `Cons` | `Description`                                                                                                                                                                                                                                                        |
| :--------------------------------- | :----: | :----: | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Interactive                        |   👍   |        |                                                                                                                                                                                                                                                                      |
| Components                         |   👍   |        |                                                                                                                                                                                                                                                                      |
| require lots of JavaScript         |        |   👎   |                                                                                                                                                                                                                                                                      |
| 🔑 `Client-server data waterfalls` |        |   👎   | Multiple components on a page need to fetch different Data one after another, So when `Data from one component` depends on the `Data fetched in another component` (Caused by the fact that we have to fetch Data on the Client when we have a 100% Client-Side App) |

---

## 100% `Server-Side`

| 100% `Server-Side`                                                | `Pros` | `Cons` | `Description`                                                                                                                                                                     |
| :---------------------------------------------------------------- | :----: | :----: | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| No components                                                     |        |   👎   |                                                                                                                                                                                   |
| Easy and fast to `fetch all data` directly from the `Data Source` |   👍   |        | For example from a `Database`, Therefore there was no need to build an `API` to communicate between `Front-End` & `Back-End`, Because we were always on the `Back-End` anyway     |
| To display the Data no JavaScript is needed at all                |   👍   |        | Meaning faster page load for our users, So in this case we could say the UI is not at all a `function of state` but of `Data` (`UI = f(data)`), Needs to `ship 0 kb of JavaScrip` |

So what we do with this information, How we we achive a UI that's a function of both of `state` & `Data` (`UI = f(data, state)`) ❔  
🔑 Having `React Components` both on the `Server` & `Client`.  
We can be `Interactive` and close to the `Data source` and ship no JavaScript at all .  
💡 The answer is `RSC`

What are React Server Component `RSC` ?

`RSC` :

- Compeletely new React full-stack architecture for building React apps .
- Introduce the `Server` as a first class citizen in React apps  
  Which means that the `Server` is now the Integral part of the React component trees of our applications .  
  Or in other wirds the `React Tree` now `extend` all the way to the `Server` ( like the bridge that closes the gap between `Client` & `Server`) By introducing brand new components which are `Server Compoennts` .
- 🚀 `Server Compoennts` & `Client Components` allow us to write a `Front-End` Code write next to `Back-End` Code .  
  We can even `compose` `Server Compoennts` & `Client Components` together to built `Full-Stack` apps that are really entirely controlled by React .
- 🔑 `Reac Server Components` are not active by default in new React apps .  
  Because there is no `Server` involvoed in `Vite`, The `Server` needs to be somewhere it needs to be integrated into this whole idea that's where `Full-Stack` frameworks like `Next` or `Remix` come into picture .
- `Server-Client Boundary` : `React Server Components` is all about `Boundaries`  
  Because they are what marks the `split points` between `code that runs on the Server` & `code that runs on the Client`

🔑 Term `RSC` Means this Whole new paradigm ( new architecture ) .

🔑 Term `Server Compoennts` are the name of this new type of components that `RSC` introduces ( This are compponents that are ernedred only on the `Server` not on the `Client` ) :

`Server Components` :

- They usualy responsible for `fetching Data` on the `Server` .
- And their goal is to make part of the UI a function of the Data that powers the application .
- Since `Server Compoennts` only Runs on the `Server` they `have no inerativity`, So no `state` which means that they require 0 JavaScript in the downloadable bundle to their job ( 0 kb ) .
- 🔑 With `Server Compoennts` essentially we can build our application `Back-end` also with `React` .
- `Server Components` becomes the default components .
- Whenever possible the` Data needs to be fetched` on the `Server`  
  for the first render to be faster and to avoid `Client-Server Waterfalls` .

🔑`Client Components` :

- `Regular Components` that run entirely on the `Client` .
- They are responsible for `interactivity`, So for the part of the app where the UI is still a `function of state` .
- become `opt in`, we need specifically need to tell a component that it should be `Client Component` if that's what we need .  
  Using `use client` Directive at the tiop of the module .
- Whenever we need `Interactivity` ne have to use the `Client Components` and they can't be rendered on the `Server` .
- `Client Components` usually apearing at the end of the Tree ( Component Tree with `RSC` & `Client Component` ) .
- 🔑 `Child Components` of Components that are already `Client Components` don't need to  
  Specify `use client` Directive again .  
  The reason is that this `children` are already inside the so-called 🔑 `Server-Client Boundary`, Besically we use `use client` Directive to create these `Client-Server Boundaries` which intern will create 🔑`Client Sub-trees` so `Sub-trees` That `only be executed in the Browser` .

🚩 `Server Components` & `Client Components` :

| Feature          | `Server Components`                                           | `Client Components`                                            | Description                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| :--------------- | :------------------------------------------------------------ | :------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default Behavior | `Default`                                                     | `opt in` (`use client`)                                        | Server Components are the default type of component. Client Components must be explicitly marked with the `use client` directive.                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| State & Hooks    | ⛔ Can't be `stateful` and can't use any `hooks`              | ✅ `state/hooks` Interactive                                   | Server Components cannot use state or React hooks. Client Components can use state, hooks, and event handlers for interactivity.                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| Lifting State Up | ⛔ Can't lift state up                                        | ✅ Can lift state                                              | Since Server Components can't have state, they can't participate in state lifting. Client Components can own and share state with their children.                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Passing Props    | ✅ Can receive and pass props                                 | ✅ Can receive and pass props                                  | Props can be passed between Server Components and from Server Components to Client Components. When crossing the `Client-Server Boundary`, props must be `Serializable`.                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Data Fetching    | ✅ Preferred. Use `async/await` directly in Server Components | ⚠️ Also possible, preferably with libraries like `React Query` | If fetched data is needed by a Client Component, it can be passed down as props from a Server Component.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Can Import       | ✅ `Server Components` and `Client Components`                | ⛔ Only `Client Components`                                    | Once inside a `Client Sub-tree` (after crossing the `Client-Server Boundary`) we cannot import Server Components anymore.                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| Can Render       | ✅ Server Components and Client Components                    | ✅ Client Components and Server Components passed as props     | Rendering is different from importing. Server Components can render both types directly. Client Components cannot import Server Components, but they can render them when they are passed as props (e.g. `children`).                                                                                                                                                                                                                                                                                                                                                                           |
| When Re-render   | on URL changes ( navigation )                                 | on state changes                                               | for Server Components They have no state so do they have ever Re-rendered ❔ 💡: Yes, Each time that the URL Changes so when the user navigate to the URL that has the Server Component that's because usualy Server Component are tied to specific Route in the framework ( in our case Next.js ) So when thr URL Changes the framework will moves to another Route all Server Components assiciated with that Route Re-render so they're execute again and might even fetch Data again, for Client Components Whenever it's own state or Parent state changes ( like we used to do till now ) |

## A Simple New Mental Model

`Traditional` React :

1. Components together display a 🔑`View` ( User Interface ) .
2. User interact with the Interface like a button, that interaction will update the state which intern will Re-render the Component and display a new Updated `View` .
3. Components also can `fetch Data` and stored them into the state which agian update the View as the Data changes .

`RSC` React :

- The Core of Mental Model remains compeletely unchanged .
- 🚩 Only difference is that the Compoennts now called the `Client Components` .

4. Now we also have `Server Components` that run exclusively on the Server but also participate in displaying the `View`
5. `Server Components` are now the `primary way` of `fetching Data` this Data can be then rendered directly and being displayed in the `View` or also can be passed as props to the `Client Components` .
6. So `Server Components` & `Client Components` are essentially connected by `props` they are like the Bridge accross the `Client-Server Boundary`
7. As the user navigate around the page, the URL will be updated which will then re-render the Server Component this usually triggers fetching data again and therefore displaying an updated View with new Data ( So in summary in this new word we have not only Client Cmponents that re-render and display the Updated Views but also Server Components that Re-render and display Updated Views as well )

🚩 `Traditional React` vs `RSC React`

| Feature                        | `Traditional React`                                       | `RSC React`                                                                                                |
| :----------------------------- | :-------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------- |
| Main Building Blocks           | Components                                                | `Server Components` + `Client Components`                                                                  |
| UI Updates                     | Components re-render when `state` changes                 | `Client Components` re-render when `state` changes and `Server Components` re-render when data/URL changes |
| Data Fetching                  | Usually fetched in Components and stored in `state`       | Primarily fetched in `Server Components`                                                                   |
| Relationship between Data & UI | `UI = f(state)` (with fetched data often stored in state) | `UI = f(data, state)`                                                                                      |
| Interactivity                  | Provided by Components                                    | Provided by `Client Components`                                                                            |
| Access to Data Sources         | Usually through APIs                                      | `Server Components` can access databases and backend resources directly                                    |
| Passing Data                   | Props between Components                                  | Props between `Server Components` and `Client Components` across the `Client-Server Boundary`              |
| What triggers Re-renders       | State updates                                             | State updates (`Client Components`) and navigation/data changes (`Server Components`)                      |
| View Generation                | Entirely from Client-side Components                      | Built collaboratively by `Server Components` and `Client Components`                                       |
| Mental Model                   | Components → State Changes → Updated View                 | Server Components fetch Data → pass Data via Props → Client Components handle Interactivity → Updated View |

## The GOOD AND BAD of the RSC Architecture

| **Good (Advantages of React Server Components)**                                                                                                                                                                                  | **Bad (Disadvantages / Trade-offs)**                                                                                                     |
| --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| You can write React components that include both front-end and back-end logic, encapsulating server-side concerns inside components. This allows building full-stack apps by composing components + Server Actions for mutations. | RSC makes React more complex overall.                                                                                                    |
| Single codebase for both front-end and back-end of the application.                                                                                                                                                               | More things to learn and understand (new mental model).                                                                                  |
| No need to build a separate API in many cases. Server Components run on the server and can directly access databases, then send rendered UI instead of JSON.                                                                      | You still need to decide architecture choices: Server vs Client Component, where to fetch data, etc. This increases decision complexity. |
| Direct database/API access in Server Components reduces client-server waterfalls and improves performance by fetching all data at once on the server.                                                                             | React APIs like Context and Hooks behave differently or are not available in Server Components, which adds limitations and confusion.    |
| No need to expose or manage API keys on the client side since all sensitive calls happen on the server.                                                                                                                           | If you also need a mobile app or external clients, you may still need to build a traditional API anyway.                                 |
| “Disappearing code” concept: Server Components don’t ship JavaScript to the browser, reducing bundle size. You can safely use large server-only libraries without impacting frontend performance.                                 | Server Components can only be used inside frameworks (like Next.js), not in plain React setups.                                          |
| Better performance: fewer client-side waterfalls, more efficient data fetching, and streaming responses.                                                                                                                          |                                                                                                                                          |
| Server Components are simpler in terms of runtime behavior: no state, no effects, no stale closures, no memoization concerns.                                                                                                     |                                                                                                                                          |
