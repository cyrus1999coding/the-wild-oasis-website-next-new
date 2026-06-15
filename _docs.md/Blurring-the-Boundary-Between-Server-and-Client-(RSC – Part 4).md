# Blurring the Boundary Between Server and Client (RSC – Part 4)

Possible Interactions between the Client and the Server part of the applications  
That follow the `React Server Component's Architecture` .

Let's taking a look how this new Architecture really blurs the lines between our Treditional notions  
Of `Server` and `Client` .

Review of Tradition notions of `Server` and `Client` :

`Traditional` :

🔑 : here we want to focus on the application themeseleves which is why in the digrams we have  
`Back-end` and `Front-End`, Instead of `Server` and `Client`

- In Traditional Model we have our `Server` where our `Back-End [API]` runs  
  👀 : for example a node.js API

- And a `Client` where each User runs our Fornt-End application  
  👀 : For example a React Application

• This `Back-end` and `Front-End` Uusally very separated in our mind and they usually also  
Haev different code bases , ANd might different be hosted on different platforms .  
So `there is very clear Boundary` `between the Server and CLient` Here.

• The `communication between these two parties` usually happens `using an API` that we implement on the Back-End, And with that API the Front-End will be able to make GET Requests  
to fetch from an API usually in format on json .

```mermaid
flowchart TD
    A[Back-end API] -->|JSON DATA GET| B(Fron-end)
```

• As soon as that JSON Data comes from `Back-end` the `Front-end` 🔑 `completely takes over`  
And the `Back-end is no longer involved in Rendering the Data` and the UI at all .  
In most cases the `Back-end` is still needed though because usually APIs allow the `Front-End` app  
to `Perform Mutations` on Data so to change the Dat ain the Back-end Database .

```mermaid
flowchart TD
    A[Back-end API] -->|JSON DATA GET| B[Front-end]
    B -->|Mutation POST, PUT, ...| A
```

• So again all Communications between `Back-end` and `Front-end` happens through this API  
in the `Traditional Model`

`Next.js with RSC + Server Actions` :

we have Component Tree like this :

```mermaid
%%{init: {"flowchart": {"defaultRenderer": "elk"}} }%%
flowchart TD
    classDef server fill:#facc15,stroke:#f59e0b,color:#000
    classDef client fill:#38bdf8,stroke:#0284c7,color:#000

    A[Next.js with RSC + SA]:::server
    A --> B1[Client Component]:::client
    A --> B2[Server Component]:::server

    B1 --> C1[Server Component]:::server
    B2 --> C2[Server Component]:::server
    B2 --> C3[Client Component]:::client

    C2 --> C4[Client Component]:::client
```

- We can imagine this types of Components as our Application `Back-End` & `Front-End`  
  Spread all through out the Component Tree .

• ❌ There is no clear Separation between the application's `Back-End` & `Front-End`  
Like we had in a more Traditional Model .  
The line between the `Back-End` & `Front-End` are completely Blured .

Is not Separatio a good thing ❔  
💡 :  
Not always, we used to thing that a `Separation of concerns` between `HTML, Css, JS`  
was very important .  
But then React came along with its Component Model and allow us to write all 3 of them in just on single Component  
Mixing everything together, And this was great .  
But now its now the Dominant way of building any Front-End apps in any Frameworks, and the same  
Thing happen hear with `React Server Component` taking some times to getting use to Mixing `Server` & `Client` But it's 🟩 Beneficial in the end .

• And the Boundaries between them are `Flexible` and `Dynamic`  
👀 : At the Top of the Tree we are on the `Back-End` with `Server Component`  
And then we have a Child that's a `Client Component` and so we're on the `Front-End` now !  
And Blow that we're suddenly on the `Back-End` again .  
🔑🚀🟩 : As a consequence of all this is that in many cases `we no longer need to even build an API` !

• 🔑`Knitting` : The pices of the `Client Code` and `Server Code` are kinda `Interweaved` here .  
Which is a Pattern that has been called `Knitting` .  
🚀 This `Knitting` is Powerfull Mechanism to `Compose the Domains of Server and Client all into one true Full-Stack Application`, 🔑`Living in just one code base and one React Component Tree`

• 🚀 No need for an `Intermediary API` in many times, that act as Intermediary between `Back-End` and `Front-End` .  
We can easily Switch betweeen these Domains at any point in the Tree and so 🚀🔑 we don't need  
An `artificial API Boundary` to `Fetch` and `Mutate` Data .

How these 2 Operations (`Fetch` and `Mutate` Data) works in the `RSC Model` :

For `Fetching Data` :

- As we already know we can simbly get some Data into a `Server Component`  
   👀 : Reading straight from a Database, And then `Render the Data directly in the Server Component` .  
   Or as an alternative, If we need that Data on the `Front-End` we can just send it to a  
   `Client Component` in 🔑`the form of Props` :

  ```mermaid
  %%{init: {"flowchart": {"defaultRenderer": "elk"}} }%%
  flowchart TD
      classDef server fill:#facc15,stroke:#f59e0b,color:#000
      classDef client fill:#38bdf8,stroke:#0284c7,color:#000

      A[Next.js with RSC + SA]:::server
      A --> B1[Client Component]:::client
      A --> B2[Server Component]:::server

      B1 --> C1[Server Component]:::server
      B2 --> C2[Server Component]:::server
      B2 --> C3[Client Component]:::client

      C2 -->|Data: Send as Props | C4[Client Component]:::client
  ```

  - 🚀 Again no need for An API here

  And this works between `any combination of Server and Client` Components :

  ```mermaid
  flowchart TD
      classDef server fill:#facc15,stroke:#f59e0b,color:#000
      classDef client fill:#38bdf8,stroke:#0284c7,color:#000

      A[Server Component]:::server
      A <--> B1[Client Component]:::client
      A --> B2[Server Component]:::server

      B1 --> C1[Server Component]:::server
      B2 --> C2[Server Component]:::server
      B2 <--> C3[Client Component]:::client

      C2 -->|Data: Send as Props | C4[Client Component]:::client

    linkStyle 0,4,5 stroke:#ef4444,stroke-width:2px,color:#ef4444  %% red arrow
  ```

For `Mutating Data` :

- We've never talked about `Mutations` in a Next.js application withing the `RSC Model`  
  We have something called `Server Action` that we can use to `Mutate Data` on the `Server`, `Directly from Client Components` .

  ```mermaid
  flowchart TD
    classDef server fill:#facc15,stroke:#f59e0b,color:#000
    classDef client fill:#38bdf8,stroke:#0284c7,color:#000

    A[Server Component]:::server
    A <--> B1[Client Component]:::client
    A --> B2[Server Component]:::server

    B1 --> C1[Server Component]:::server
    B2 --> C2[Server Component]:::server
    B2 <--> C3[Client Component]:::client

    C2 -->|Data: Send as Props| C4[Client Component]:::client
    C4 -->|Mutation: Server Actions SA| C2

    %% Colored arrows (linkStyle index is 0-based in link order)
    linkStyle 0,4,5 stroke:#ef4444,stroke-width:2px,color:#ef4444
    linkStyle 6 stroke:#00FF00,stroke-width:2px,color:#00FF00
  ```

- More about `Server Actions` a bit later but essentially using them replaces the `Post`, `Put` and ... Requests  
  That we would typically make to the Back-End API .

🚩 the differneces between `Importing` Vs. `Rendering` `Server & Client` Components :

```mermaid
flowchart TD
  classDef server fill:#facc15,stroke:#f59e0b,color:#000
  classDef client fill:#38bdf8,stroke:#0284c7,color:#000

  A["A (SC)"]:::server
  A --- B1["B (CC)"]:::client
  A --- B2["C (SC)"]:::server

  B1 --- C1["D (SC)"]:::server
  B2 --- C2["E (CC)"]:::server
  B2 --- C3["E (CC)"]:::client

  C2 --- D1["C (CC)"]:::client
```

- In this Component Tree it's important to Remember that a 🔑 line means that the `Parent Component` `Renders` the  
   `Child Component` that its connected to .

  ```mermaid

  ```

# Blurring the Boundary Between Server and Client (RSC – Part 4)

Possible Interactions between the Client and the Server part of the applications  
That follow the `React Server Component's Architecture` .

Let's taking a look how this new Architecture really blurs the lines between our Treditional notions  
Of `Server` and `Client` .

Review of Tradition notions of `Server` and `Client` :

`Traditional` :

🔑 : here we want to focus on the application themeseleves which is why in the digrams we have  
`Back-end` and `Front-End`, Instead of `Server` and `Client`

- In Traditional Model we have our `Server` where our `Back-End [API]` runs  
  👀 : for example a node.js API

- And a `Client` where each User runs our Fornt-End application  
  👀 : For example a React Application

• This `Back-end` and `Front-End` Uusally very separated in our mind and they usually also  
Haev different code bases , ANd might different be hosted on different platforms .  
So `there is very clear Boundary` `between the Server and CLient` Here.

• The `communication between these two parties` usually happens `using an API` that we implement on the Back-End, And with that API the Front-End will be able to make GET Requests  
to fetch from an API usually in format on json .

```mermaid
flowchart TD
    A[Back-end API] -->|JSON DATA GET| B(Fron-end)
```

• As soon as that JSON Data comes from `Back-end` the `Front-end` 🔑 `completely takes over`  
And the `Back-end is no longer involved in Rendering the Data` and the UI at all .  
In most cases the `Back-end` is still needed though because usually APIs allow the `Front-End` app  
to `Perform Mutations` on Data so to change the Dat ain the Back-end Database .

```mermaid
flowchart TD
    A[Back-end API] -->|JSON DATA GET| B[Front-end]
    B -->|Mutation POST, PUT, ...| A
```

• So again all Communications between `Back-end` and `Front-end` happens through this API  
in the `Traditional Model`

`Next.js with RSC + Server Actions` :

we have Component Tree like this :

```mermaid
%%{init: {"flowchart": {"defaultRenderer": "elk"}} }%%
flowchart TD
    classDef server fill:#facc15,stroke:#f59e0b,color:#000
    classDef client fill:#38bdf8,stroke:#0284c7,color:#000

    A[Next.js with RSC + SA]:::server
    A --> B1[Client Component]:::client
    A --> B2[Server Component]:::server

    B1 --> C1[Server Component]:::server
    B2 --> C2[Server Component]:::server
    B2 --> C3[Client Component]:::client

    C2 --> C4[Client Component]:::client
```

- We can imagine this types of Components as our Application `Back-End` & `Front-End`  
  Spread all through out the Component Tree .

• ❌ There is no clear Separation between the application's `Back-End` & `Front-End`  
Like we had in a more Traditional Model .  
The line between the `Back-End` & `Front-End` are completely Blured .

Is not Separatio a good thing ❔  
💡 :  
Not always, we used to thing that a `Separation of concerns` between `HTML, Css, JS`  
was very important .  
But then React came along with its Component Model and allow us to write all 3 of them in just on single Component  
Mixing everything together, And this was great .  
But now its now the Dominant way of building any Front-End apps in any Frameworks, and the same  
Thing happen hear with `React Server Component` taking some times to getting use to Mixing `Server` & `Client` But it's 🟩 Beneficial in the end .

• And the Boundaries between them are `Flexible` and `Dynamic`  
👀 : At the Top of the Tree we are on the `Back-End` with `Server Component`  
And then we have a Child that's a `Client Component` and so we're on the `Front-End` now !  
And Blow that we're suddenly on the `Back-End` again .  
🔑🚀🟩 : As a consequence of all this is that in many cases `we no longer need to even build an API` !

• 🔑`Knitting` : The pices of the `Client Code` and `Server Code` are kinda `Interweaved` here .  
Which is a Pattern that has been called `Knitting` .  
🚀 This `Knitting` is Powerfull Mechanism to `Compose the Domains of Server and Client all into one true Full-Stack Application`, 🔑`Living in just one code base and one React Component Tree`

• 🚀 No need for an `Intermediary API` in many times, that act as Intermediary between `Back-End` and `Front-End` .  
We can easily Switch betweeen these Domains at any point in the Tree and so 🚀🔑 we don't need  
An `artificial API Boundary` to `Fetch` and `Mutate` Data .

How these 2 Operations (`Fetch` and `Mutate` Data) works in the `RSC Model` :

For `Fetching Data` :

- As we already know we can simbly get some Data into a `Server Component`  
   👀 : Reading straight from a Database, And then `Render the Data directly in the Server Component` .  
   Or as an alternative, If we need that Data on the `Front-End` we can just send it to a  
   `Client Component` in 🔑`the form of Props` :

  ```mermaid
  %%{init: {"flowchart": {"defaultRenderer": "elk"}} }%%
  flowchart TD
      classDef server fill:#facc15,stroke:#f59e0b,color:#000
      classDef client fill:#38bdf8,stroke:#0284c7,color:#000

      A[Next.js with RSC + SA]:::server
      A --> B1[Client Component]:::client
      A --> B2[Server Component]:::server

      B1 --> C1[Server Component]:::server
      B2 --> C2[Server Component]:::server
      B2 --> C3[Client Component]:::client

      C2 -->|Data: Send as Props | C4[Client Component]:::client
  ```

  - 🚀 Again no need for An API here

  And this works between `any combination of Server and Client` Components :

  ```mermaid
  flowchart TD
      classDef server fill:#facc15,stroke:#f59e0b,color:#000
      classDef client fill:#38bdf8,stroke:#0284c7,color:#000

      A[Server Component]:::server
      A <--> B1[Client Component]:::client
      A --> B2[Server Component]:::server

      B1 --> C1[Server Component]:::server
      B2 --> C2[Server Component]:::server
      B2 <--> C3[Client Component]:::client

      C2 -->|Data: Send as Props | C4[Client Component]:::client

    linkStyle 0,4,5 stroke:#ef4444,stroke-width:2px,color:#ef4444  %% red arrow
  ```

For `Mutating Data` :

- We've never talked about `Mutations` in a Next.js application withing the `RSC Model`  
  We have something called `Server Action` that we can use to `Mutate Data` on the `Server`, `Directly from Client Components` .

  ```mermaid
  flowchart TD
    classDef server fill:#facc15,stroke:#f59e0b,color:#000
    classDef client fill:#38bdf8,stroke:#0284c7,color:#000

    A[Server Component]:::server
    A <--> B1[Client Component]:::client
    A --> B2[Server Component]:::server

    B1 --> C1[Server Component]:::server
    B2 --> C2[Server Component]:::server
    B2 <--> C3[Client Component]:::client

    C2 -->|Data: Send as Props| C4[Client Component]:::client
    C4 -->|Mutation: Server Actions SA| C2

    %% Colored arrows (linkStyle index is 0-based in link order)
    linkStyle 0,4,5 stroke:#ef4444,stroke-width:2px,color:#ef4444
    linkStyle 6 stroke:#00FF00,stroke-width:2px,color:#00FF00
  ```

- More about `Server Actions` a bit later but essentially using them replaces the `Post`, `Put` and ... Requests  
  That we would typically make to the Back-End API .

🚩 the differneces between `Importing` Vs. `Rendering` `Server & Client` Components :

```mermaid
flowchart TD
  classDef server fill:#facc15,stroke:#f59e0b,color:#000
  classDef client fill:#38bdf8,stroke:#0284c7,color:#000

  A["A (SC)"]:::server
  A --- B1["B (CC)"]:::client
  A --- B2["C (SC)"]:::server

  B1 --- C1["D (SC)"]:::server
  B2 --- C2["E (CC)"]:::server
  B2 --- C3["E (CC)"]:::client

  C2 --- D1["C (CC)"]:::client
```

- In this Component Tree it's important to Remember that a 🔑 line means that the `Parent Component` `Renders` the  
   `Child Component` that its connected to .

  ```mermaid
  flowchart TD

  classDef server fill:#facc15,stroke:#f59e0b,color:#000
  classDef client fill:#38bdf8,stroke:#0284c7,color:#000
  classDef label fill:none,stroke:none,color:#666

  A["A (SC)"]:::server

  subgraph G1[" "]
      B["B (CC)"]:::client
      D["D (SC)"]:::server
      B --- D
  end

  C["C (SC)"]:::server
  E["E (SC)"]:::server
  F["F (CC)"]:::client
  G["G (CC)"]:::client

  A --- B
  A ---|renders| C

  C --- E
  C --- F

  E --- G

  LBL["◀ Client Component rendering a Server Component"]:::label
  LBL -.-> B
  ```

  This seems impossible, `Client Component` Rendering `Server Component`, right ❔  
   When we are on the `Client` there should be no going back to the `Server` ❔  
   💡 :  
   There is important trick that allows us to do just this  
   🔑 we can `Render` a `Server Compnent` Inside a `Client Component` if ew pass the  
   `Server Compnent` as the `Prop` . ( Can be `children` Prop, or any other regular Prop)  
   👀 :

  ```tsx
  import B from "B";
  import C from "C";
  import D from "D";

  function A() {
    return (
      <div>
        <B>
          <D> Hey 😄 </D>
        </B>
      </div>
    );
  }
  ```

  - 🔑 This whole thing works because `at the point` in which the `Server Component` instance D is passed as Prop  
    It has aleady been `Imported` and `Executed` on the `Server` .

  - So for these Scnario to be possible Component `A` needs to import ont only `B` but also compoennt `D` and this bering us to Something we call the 🔑`Dependecy Tree` :

  ```mermaid
  flowchart TD
  classDef server fill:#facc15,stroke:#f59e0b,color:#000
  classDef client fill:#38bdf8,stroke:#0284c7,color:#000

  A["A (SC)"]:::server
  A --- B1["B (CC)"]:::client
  A --- B2["D (SC)"]:::server
  A ---|Imports| B3["C (SC)"]:::server

  B3 --- C1["E (CC)"]:::client
  B3 --- C2["E (CC)"]:::client

  C1 --- D1["C (CC)"]:::client
  ```

  - 🔑`Dependecy Tree` : Trees that shows Modules imported by other Modules  
    So here line means that the `Parent Module` imports the Child Module

  - 🔑 Notice how this `Dependecy Tree` is differnet from the `Component Tree`  
    Becuase again Component `A` `needs to Import` Component `B` & `D` for this code to work .  
    ⛔ Otherwise without first importing component `D`, `D` `couldn't be passed as a Prop` .

  - 🔑🔑 In `React Server Components Model` It's actually this `Dependency Tree`,  
    Where the Client-Server Boundaries are Established .  
    ❌ Not in `Component Tree`  
    ✅ In this `Dependency Tree`  
    This means That ↓  
    ❌ `Client Components` Can not import `Server Components`
    ✅ Only `other Client Components`  
    🔑❌ It means that it's not possible to `go back over the Client-Sevrer Boundary` and import Server Component from the Client Components .  
    🔑✅ `Client Components` can `Render` `Server Components` as we just leared as Props passed
    - Recap why its possible :
      - In our example Component `A` is importing Component `B` and `D`
      - This way Server Component `D` can 🔑`executed` right here in Server Component `🔑before`  
        being passed to the Client Component `B` .
      - 🔑 So in fact `we're not going back to the Sevrer` in Order to Render `D`,  
        Again because it's ✅`already been Created on the Server` and only then it `passed to the Client` .
      - Therefore in `Component Tree` → `D` apeares below `B`  
        Because it's clearly a `Child Component` .  
        But in the `Dependency Tree` → it has been imported inside `A`
      - ✅ This way the `Client-Server Boundary` has not been crossed

  - Server Component's can `Import` and `Render` all the Components
  - See how the Component `E` is `Importing` Client Component `C` :

    ```mermaid
    flowchart TD
    classDef server fill:#facc15,stroke:#f59e0b,color:#000
    classDef client fill:#38bdf8,stroke:#0284c7,color:#000

    A["A (SC)"]:::server
    A --- B1["B (CC)"]:::client
    A --- B2["D (SC)"]:::server
    A ---|Imports| B3["C (SC)"]:::server

    B3 --- C1["E (CC)"]:::client
    B3 --- C2["E (CC)"]:::client

    subgraph G1[" "]
      C1["B (CC)"]:::client
      D1["C (CC)"]:::client
      C1 --- D1
    end

    style G1 stroke:#ef4444,stroke-width:3px
    ```

    - 🔑🔑 But if we look closely at the `Dependency Tree` we see that Component `C`
      is also a `Server Component`

      ```mermaid
      flowchart TD
      classDef server fill:#facc15,stroke:#f59e0b,color:#000
      classDef client fill:#38bdf8,stroke:#0284c7,color:#000

      A["A (SC)"]:::server
      A --- B1["B (CC)"]:::client
      A --- B2["D (SC)"]:::server
      A ---|Imports| B3["C (SC)"]:::server

      B3 --- C1["E (CC)"]:::client
      B3 --- C2["E (CC)"]:::client

      subgraph G1[" "]
        C1["B (CC)"]:::client
        D1["C (CC)"]:::client
        C1 --- D1
      end

      style G1 stroke:#ef4444,stroke-width:3px
      style B3 stroke:#ef4444,stroke-width:1px,fill:#ef4444
      ```

      How that can be ❔ is C a Server Component or Client Component ❔
      💡 :
      the quick answer is that in can be both .
      A Component jsut a Definition ( `Blueptint` ) we can use a Component multiple times through our app which will create a component instance each time that we used that Component .
      In the `RSC` Model if a Component doesn't have the `use Client` Directive then
      By default it becomes a Instance of a Server Component as soon as it used .
      That's exactly whats happening here as Component `C` is imprted by `Server Component` `A`
      So again Component `C` has no `use Client` Directive therefore by default this instance of the Component is a `Server Component `
      But the second time Component C is used at the `bottom of the Tree` ❔

      ```mermaid
            flowchart TD
      classDef server fill:#facc15,stroke:#f59e0b,color:#000
      classDef client fill:#38bdf8,stroke:#0284c7,color:#000
      classDef label fill:none,stroke:none,color:#666

      A["A (SC)"]:::server
      A --- B1["B (CC)"]:::client
      A --- B2["D (SC)"]:::server
      A ---|Imports| B3["C (SC)"]:::server

      B3 --- C1["E (CC)"]:::client
      B3 --- C2["E (CC)"]:::client

      subgraph G1[" "]
        C1["B (CC)"]:::client
        D1["C (CC)"]:::client
        C1 --- D1
      end

      style G1 stroke:#ef4444,stroke-width:3px
      style B3 stroke:#ef4444,stroke-width:1px,fill:#ef4444

      LBLB1["use client"]:::label
      LBLC1["use client"]:::label
      LBLC2["use client"]:::label
      LBLB1 -.-> B1
      LBLC1 -.-> C1
      LBLC2 -.-> C2
      ```

      We know Components `B`, `E` have the `use client` Directive because they clearly creates  
      `Client-Server Boundaries` .  
      🔑 And this is this `Client Component` `E` is importing `Server Component` `C` ( Myself : Teacher early said that it's not possible )  
      So whats gonna happen now ❔  
      💡 :  
      This time `Server Component` `C` is used a Client Componrnt Instance will be created because `Server Component` `C` is 🔑🔑`Imported` By  
      A `Client Component` `E`, And as we already know 🔑🔑`Children of Client Components` will `automatically` become `Client Components` as well .  
      And that's how we end up with `Component` `C` being a `Server Component Instance` in one place and `Client Component Instance`  
      in another place of the Tree .  
      🔑 so the Type of Compoent Instance that will be created is not set in stone .

    - If a the Component is `imprted` and `used` by a `Client Component` so inside the `Client-Server` Boundary  
      It will end up creating `Instance` of a `Client Component` too .  
      Otherwise an `Instance of a Server Component` is created instead like the first usage of `C` at the top of the Tree .