# What is React Suspense

Modern React Feature → `Suspense`

`Suspense` :

- Built in React Feature which we can use to `Catch` or `Isolate` Components that are not ready to be rendered yet .  
  Because 🔑 they're doing some `A-synchronous` Work .

- We say `these Components` or even the `Entire Sub-trees` are 🔑`Suspending`  
  Again because they're not ready to be rendered by React .

- Conceptually we can think of `Suspense` of being a `Catch` Block of  
  `Try-Catch` Statement .  
  But instead of catching Errors it catched Components that are Suspending

What might causes a Component to be Suspending in the first place ❔  
💡 : There are 2 main reasons which are both `A-synchronous` tasks

1. `Fetching Data` using a library that supoorts `Suspense` → 👀 `React Query`,` Next.js`
2. Using additional code using `React Lazy Loading` Feature which we've used earlier

🚀 : The main usecase of `Suspense` is `Data Fetching` .

👀 :

```mermaid
graph TD
  App --> Nav
  App --> Products
  App --> Filter
  Products --> List

  Products["Products (Suspending Component)"]
```

```mermaid
graph TD
  App --> Nav
  App --> Products
  App --> Filter
  Products --> List

  %% Styling
  classDef special fill:#4f46e5,color:#ffffff,stroke:#312e81,stroke-width:2px;

  class Products special;
```

### FLOW :

- `Products` is component that will be `suspending` while it fetches the profuct Data
- Since we have `suspending` Component we need to catch it using `suspence`

  ```mermaid
  flowchart TD
    App[App]

    Nav[Nav]
    Suspense[Suspense]

    Products[Products]
    Filter[Filter]

    List[List]

    App --> Nav
    App --> Suspense

    Suspense --> Products
    Suspense --> Filter

    Products --> List

    %% Styling
    classDef products fill:#4f46e5,color:#ffffff,stroke:#312e81,stroke-width:2px;
    classDef suspence fill:#C9D62B,color:#ffffff,stroke:#312e81,stroke-width:2px;

    class Products products;
    class Suspense suspence;
  ```

  Wraping this Sub-tree into a `Suspense` Component that we can import from React .  
  We could also only wrap the `Products` Components itself but let's say `Filter` depends on  
  `Products` in order to work, So we keep them together Under the `Suspense` Component .

- With this We implemented a `React native way` to support and handle `A-synchronous Operation`  
  Like `Data Feching` in a 🔑`Declarative` way means that we can use Components in our `JSX` instead of `Imprative` Render Logic .  
  In this case means to just wrap a Component that performs `A-synchronous Operation` into a `Suspense` .  
  🚀 : We no longer need the `isLoading State` and `Ternaries` in our `Render Logic` .  
  Which make our Component so much cleaner and simpler .

What happens when we uses `Suspense` Component like this ❔  
💡 :

```mermaid
flowchart TD
    App[App]
    Nav[Nav]
    Suspense[Suspense]

    Products[Products]
    Filter[Filter]
    List[List]

    App --> Nav
    App --> Suspense

    Suspense --> Products
    Suspense --> Filter

    Products --> List

    %% Styling

    classDef primary fill:#3b82f6,color:#ffffff,stroke:#1d4ed8,stroke-width:2px;
    classDef suspense fill:#10b981,color:#ffffff,stroke:#065f46,stroke-width:2px,stroke-dasharray: 5 3;
    classDef other fill:#e5e7eb,color:#111827,stroke:#9ca3af,stroke-width:1px;

    class App primary;
    class Nav primary;

    class Suspense suspense;

    class Products other;
    class Filter other;
    class List other;
```

### FLOW

- Whenever `during the Render Process`, React finds a `Component` or a `Sub-tree` that is  
  `Currently Suspending` .

- it will `move back up to the closest Suspense Parent` which we also call a 🔑`Suspense Boundary` .  
  It's a `Boundary` because it `Separate the suspending Sub-tree from the Rest of the App`  
  At this point React might already have Rendered the `Filter` Component that `doesn't depend on Products` .

  ```mermaid
  flowchart TD
    App[App]
    Nav[Nav]
    Suspense[Suspense]

    Products[Products]
    Filter[Filter]
    List[List]

    App --> Nav
    App --> Suspense

    Suspense --> Products
    Suspense --> Filter

    Products --> List

    %% Styling

    classDef primary fill:#3b82f6,color:#ffffff,stroke:#1d4ed8,stroke-width:2px;
    classDef suspense fill:#10b981,color:#ffffff,stroke:#065f46,stroke-width:2px,stroke-dasharray: 5 3;
    classDef other fill:#e5e7eb,color:#111827,stroke:#9ca3af,stroke-width:1px;

    class App primary;
    class Nav primary;
    class Filter primary;

    class Suspense suspense;

    class Products other;
    class List other;
  ```

  However 🔑 `in this step all the already Rendered children are discarded`  
  And a 🔑`Fallback Compoennt` or piece of JSX is rendered instead While `A-synchronous Operation` is happening in the background.

- Display `fallback component`/`JSX`

  ```mermaid
  flowchart TD
  App[App]
  Nav[Nav]
  Suspense[Suspense]

  Spinner[🌀 Spinner]

  App --> Nav
  App --> Suspense

  Suspense --> Spinner

  %% Styling
  classDef primary fill:#3b82f6,color:#ffffff,stroke:#1d4ed8,stroke-width:2px;
  classDef suspense fill:#10b981,color:#ffffff,stroke:#065f46,stroke-width:2px,stroke-dasharray: 5 3;

  class App primary;
  class Nav primary;

  class Suspense suspense;

  class Spinner primary;
  ```

  🚀 Previously we had to use `isLoading` State and then render the `<Spinner>` inside `Products` whenever `isLoading` was true .  
  But in this scenario we can Render the `<Spinner>` 🔑Instead of the `Products` Component,  
  Whenever the `Products` is `Suspending` making that component a lot more `Declarative` and  
  Also giving it fewer responsibities .

- Once the `A-synchronous` work is Done ✅  
  Or in other wors once the `Suspended Component` is ready and no longer `Suspending`  
  React will attemp to Render the Sub-tree under the `Suspense Boundary` again now with the  
  `Fetched Products` Data .  
  That's how we use `Suspense`

  ```mermaid
    flowchart TD
    App[App]
    Nav[Nav]
    Suspense[Suspense]

    Products[Products]
    Filter[Filter]
    List[List]

    App --> Nav
    App --> Suspense

    Suspense --> Products
    Suspense --> Filter

    Products --> List

    %% Styling

    classDef primary fill:#3b82f6,color:#ffffff,stroke:#1d4ed8,stroke-width:2px;
    classDef suspense fill:#10b981,color:#ffffff,stroke:#065f46,stroke-width:2px,stroke-dasharray: 5 3;
    classDef other fill:#e5e7eb,color:#111827,stroke:#9ca3af,stroke-width:1px;
    classDef after-suspense fill:#2B36D6,color:#ffffff,stroke:#9ca3af,stroke-width:1px;

    class App primary;
    class Nav primary;
    class Filter primary;

    class Suspense suspense;

    class Products after-suspense;
    class List primary;
  ```

🔑 Components, do not automatically `Suspend` just because an `A-Sync Operation` is happening  
Inside of them .  
So if we make a `Regualr Fetch Request` inside an `Effect` or `Event Handler` in a Component  
in a `Regular React app` that Component ❌ will not automatically `suspend` and `Suspense` won't work as we described .  
✅ The whole `Suspense` Architecture is exteremly `complex` and manually integrating  
`A-synchronous Operations` with `Suspense` is very hard so we leave this work to `libraries`  
and `Frameworks` ( `React Query`, `Remix`, `Next` ) have this .  
Also `Suspense` works just as advertised when combined with `React.lazy` such as we did eariler .

A look Behind the scenes :

`Fiber Tree Repersentation` :

```mermaid
mindmap
  root((App))
    Nav
    Suspense
      Products
        Filter
        List
```

this way `Child` and `Sibiling` relations are implemented in slightly differnet way .

🧠 `Fiber Tree` :

- Internal reperesntation of each component instance and DOM Element of our app .
- 🚩 `Fiber Tree` vs `Component Tree` :  
  `Fiber Tree` is a `Mutable Data Structure`that is never Distoryed .  
  Which make it perfect place for string `States`, `Hooks` and ...  
  🔑 Also its this `Fiber Tree` that enables so called 🔑`Concurrent Freatures` which allows React to pause rendering  
  with `Suspense` in the first place .

Behind the scenes in the `Reconciliation` phase whenever we use  
`Suspense` the `child Tree` below the 🔑 `Suspence Boundary` is actually moved into another built-in Component called 🔑`Activity` .

```mermaid
flowchart TD
    App[App]
    Nav[Nav]

    Suspense[🔑 Suspense Boundary]

    Activity[🔑 Activity]
    Spinner[🔄 Spinner Fallback]

    Products[Products]
    Filter[Filter]
    List[List]

    App --> Nav
    App --> Suspense

    Suspense --> Activity
    Suspense -. when suspended .-> Spinner

    Activity --> Products
    Products --> Filter
    Products --> List

    %% Styling
    classDef primary fill:#3b82f6,color:#fff,stroke:#1d4ed8,stroke-width:2px;
    classDef suspense fill:#10b981,color:#fff,stroke:#065f46,stroke-width:2px,stroke-dasharray: 5 3;
    classDef internal fill:#f59e0b,color:#fff,stroke:#b45309,stroke-width:2px;
    classDef fallback fill:#ef4444,color:#fff,stroke:#991b1b,stroke-width:2px;
    classDef after-suspense fill:#2B36D6,color:#ffffff,stroke:#9ca3af,stroke-width:1px;

    class App,Nav,Filter,List primary;
    class Products after-suspense;
    class Suspense internal;
    class Activity internal;
    class Spinner fallback;
```

- Again moving the `Sub-tree` into the `Activity` happens in the `Fiber Tree`  
  So we wont ever use this `Activity` Component Directly in our code .

- 🔑 Also the `fallback` that we specified is also already placed as a `Sibiling` of the `Activity` .  
  The `fallback` is initially hidden because a so-called 🔑`mode` on `acitivy` is set to `Visible` ( `Activity = "Visible"`) Meaning that the Suspence cildren are now visible .
  then as soon as the `component suspense` this mode will be set to `hidden` 👇

  ```mermaid
  flowchart TD
    App[App]
    Nav[Nav]

    Suspense[🔑 Suspense Boundary]

    Activity[🔑 Activity]
    Spinner[🔄 Spinner Fallback]

    Products[Products]
    Filter[Filter]
    List[List]

    App --> Nav
    App --> Suspense

    Suspense --> Activity
    Suspense -. when suspended .-> Spinner

    Activity --> Products
    Products --> Filter
    Products --> List

    %% Styling
    classDef primary fill:#3b82f6,color:#fff,stroke:#1d4ed8,stroke-width:2px;
    classDef suspense fill:#10b981,color:#fff,stroke:#065f46,stroke-width:2px,stroke-dasharray: 5 3;
    classDef internal fill:#f59e0b,color:#fff,stroke:#b45309,stroke-width:2px;
    classDef fallback fill:#ef4444,color:#fff,stroke:#991b1b,stroke-width:2px;
    classDef after-suspense fill:#2B36D6,color:#ffffff,stroke:#9ca3af,stroke-width:1px;
    classDef gray fill:##9ca3af,color:#fff,stroke:#9ca3af,stroke-width:1px;

    class App,Nav primary;
    class Products gray;
    class Filter gray;
    class List gray;
    class Suspense internal;
    class Activity internal;
    class Spinner fallback;
  ```

  And as a Cconsequense the `fallback spinner` will be render, and the `Sub-tree` will be hidden .

- Once the `A-synchronous` work is done, the `Activity mode` set back to `visible` and the `final Sub-tree` can finally be rendered

  ```mermaid
  flowchart TD
    App[App]
    Nav[Nav]

    Suspense[🔑 Suspense Boundary]

    Activity[🔑 Activity]
    Spinner[🔄 Spinner Fallback]

    Products[Products]
    Filter[Filter]
    List[List]

    App --> Nav
    App --> Suspense

    Suspense --> Activity
    Suspense -. when suspended .-> Spinner

    Activity --> Products
    Products --> Filter
    Products --> List

    %% Styling
    classDef primary fill:#3b82f6,color:#fff,stroke:#1d4ed8,stroke-width:2px;
    classDef suspense fill:#10b981,color:#fff,stroke:#065f46,stroke-width:2px,stroke-dasharray: 5 3;
    classDef internal fill:#f59e0b,color:#fff,stroke:#b45309,stroke-width:2px;
    classDef fallback fill:#ef4444,color:#fff,stroke:#991b1b,stroke-width:2px;
    classDef after-suspense fill:#2B36D6,color:#ffffff,stroke:#9ca3af,stroke-width:1px;
    classDef gray fill:##9ca3af,color:#fff,stroke:#9ca3af,stroke-width:1px;

    class App,Nav primary;
    class Products after-suspense;
    class Filter primary;
    class List primary;
    class Suspense internal;
    class Activity internal;
    class Spinner fallback;
  ```

- If a Component again `Suspend` later the `fallback` will be shown again .  
  And this entire proccess runs again as well .  
  Always keeping the `Sub-tree` in the `Fiber Tree`

- 🧠🔑 We mentioned The `renedred work is dicarded`
  - Actuly True
  - But here we looking at the `Fiber Tree` where Elements are actually not distroyed .  
    This has very important implication the fact that `Suspense children` are  
    simply `hidden` and remain in the `Fiber Tree` means that all `State` in the  
    `Sub-tree` is 🚀`Preserved` during subsequent `Suspending` and `Un-suspending` phases .

- 🔑 `Exeption` that the `fallback` will render again if the component suspense agian .  
  So the `fallback` will not be shown if the `function that triggeres the Suspense`,  
  For example a `Fetch call` is wrapped in a 🔑`transition` using  
  🔑`ReactStartTransition function`  
  Why does it matter ❔  
  💡 : 🔑 It's very important because in Next.js all page Navigations are wrapped  
   inside `Transitions` means that  
   👀 :  
   For example if a Component `Re-fetched Data` as `a result of Page Transition`  
   Or in other words `navigation` caused by user the `fallback` will not be rendered agian .  
   🟥 Which seems strange and many times is not what we want .  
   🟩 We can easily fix this by passing in a 🔑`Unique Key Prop` Similar to what we  
   learned eariled, this will then `Reset` this `Suspense Boundary` .

How does the `Suspense Boundary` know a `Child Component` is currently suspending ❔  
Usually `children` don't talk to their `Parent Component` in Reacr right ❔  
💡 :  
The Trick is that behind the scenes `a Component throws a Promise` which will then  
Trigger the `Suspense Boundary` to render the fallback

```mermaid
flowchart TD
    App[App]
    Nav[Nav]

    Suspense[🔑 Suspense Boundary]

    Activity[🔑 Activity]
    Spinner[🔄 Spinner Fallback]

    Products[Products]
    Filter[Filter]
    List[List]

    Promise["🚨 Promise Thrown"]

    %% Tree Structure
    App --> Nav
    App --> Suspense

    Suspense --> Activity
    Activity --> Products
    Products --> Filter
    Products --> List

    %% Suspension Flow
    Products -. throws .-> Promise
    Promise -. caught by .-> Suspense

    Suspense -. when suspended .-> Spinner

    %% Styling
    classDef primary fill:#3b82f6,color:#fff,stroke:#1d4ed8,stroke-width:2px;
    classDef suspense fill:#10b981,color:#fff,stroke:#065f46,stroke-width:2px,stroke-dasharray: 5 3;
    classDef internal fill:#f59e0b,color:#fff,stroke:#b45309,stroke-width:2px;
    classDef fallback fill:#ef4444,color:#fff,stroke:#991b1b,stroke-width:2px;
    classDef promise fill:#8b5cf6,color:#fff,stroke:#5b21b6,stroke-width:2px;

    class App,Nav,Filter,List primary;
    class Products primary;
    class Suspense suspense;
    class Activity internal;
    class Spinner fallback;
    class Promise promise;
```

- This is a bit strange because usually we throw Errors not Promises .  
  But this is a Mechanism that React Team came up with .

- So on a High Level `the Component Mark itself as Suspending` by  
  `Throwing a Promise` and there by `notifying the Closest Suspense Boundary` .

GPT : 🔑 That's why you'll often hear that Fiber is a `linked tree`.  
The key idea:  
• fiber.child = first child  
• fiber.sibling = next sibling at the same level  
• fiber.return = is the pointer that goes back to the parent fiber

```mermaid
flowchart TD
    App[App Fiber]
    Nav[Nav Fiber]
    Suspense[Suspense Fiber]
    Products[Products Fiber]
    Filter[Filter Fiber]
    List[List Fiber]

    %% Child pointers
    App -->|child| Nav
    Suspense -->|child| Products
    Products -->|child| Filter

    %% Sibling pointers
    Nav -.->|sibling| Suspense
    Filter -.->|sibling| List

    %% Return pointers
    Nav ==> |return| App
    Suspense ==> |return| App
    Products ==> |return| Suspense
    Filter ==> |return| Products
    List ==> |return| Products

    %% Styling
    classDef fiber fill:#3b82f6,color:#fff,stroke:#1d4ed8,stroke-width:2px;
    classDef returnLink stroke:#f59e0b,stroke-width:2px;

    class App,Nav,Suspense,Products,Filter,List fiber;

    linkStyle 5,6,7,8,9 stroke:#f59e0b,stroke-width:2px;
```
