# How RSC Works Behind the Scenes (RSC – Part 2)

## A Quick Review of Rendering In React :

### `Traditional` React :

- Writiing some Components .

- Composing Components in the User Interface will end uup with a Tree of Component Instances  
  Which is called `Component Tree` in React .

- Rendering this `Component Tree`  
  🧠 Rendering means to call each Components function Resulting `React Element` which is  
  `JavaScript Object` that contains all the information necessary to `create the DOM Elements`  
  for corresponding Component Instance, as a result of Rendering we end up with  
  `React ELement Tree` which we can also call the `Vitual DOM` .

- Its this `Vitual DOM` which will then be commited to the actualy DOM by creating all the  
  Neccessary `DOM Elements` to `represent the different elements in the React ELement Tree` .  
  This is how the Component we write becomes HTML Elements on the Screen as UIs .

📌 We didn't include diffing, Re-rendering, reconciliation and ... because this is just a review .

### `Server Component` in `RSC` Architecture :

Component Tree contains `Server Components` & `Regular ( Client ) Components`

How and Where `Server & Client Components` are Rendered step by step :

1. React countring with Component Tree like this, first thig is `All Server Components are Rendered` on the `Server` .  
    Which results in a `React Element` each of this `React Element` just `contains the output of the Server Component` .  
   So they only contain information of how the DOM for each component will look like  
   🔑 They no longer contain the code itself that was neccessary to render each component .  
   🔑 So the `code from Sevrer Componet has disapeared right on the Server` .

Why does `code from Sevrer Componet has disapeared right on the Server` matter ❔  
💡 This is the `reason why we can't use the State in the Server Components` .  
It's because functions like useState or useEffect would just disapear as the component is rendered .  
It needs to be this way `because these React Elements have to be sent to the Client later` .  
So the whole thing need to 🔑 `Serializable`  
Which functions are not .  
Therefore there is no way of sending the functions like useStata to the Browser .  
🔑 Also no way of keeping track of stats `Because we have no Fiber Tree on the Server` .  
And even if we had one we couldn't send it to the Client anyway

What about the `Client Components` ❔  
💡 Since we're still on the Server, this is not where the `Client Components` gonna be Rendered .  
We can imagine this Component Tree contains a `placeholder` ( `Like a Hole` in place where each Client Component will eventually be Rendered )

2. Each of this `placeholder`s 🔑 `contains the Serialized Props that might have been passed from a Server Component to the Current Client Component plus the URL to the Script that contains the actualy Component Code`  
   This `reference to the code is neccessary so that the Client Component can later be executed on the Client` ( So it acn be Rendered on the `Client` ) .

Creating the script with the `Component Code` & `URL` is complex that `must be powered by the Bundler` that framework is using Not the React Itself .

3. Client Components `won't be rendered on the Server`, therefore we need to pass them into the `Client`  
   And what information is neccessary for that ❔  
   💡 :  
   • the `Props` that they will recieved .  
   • The `code that run the Components on the Client`.  
   • That's exactly what each of these `placeholder` will contain

4. At the end on of theis wiered `Component Tree` that is `mix of Executed and Un-executed Component Instances`  
   Which we call the 🔑 `RSC Payload` .

So this `RSC Payload` is essentially the virtual DOM of `all Server Components` ( since they have already been rendered ),  
Plus `Sub-trees of Un-rendered Client Component` .

It's called `RSC Payload` because it's this `Data Structure` that will be send to the Client on the next step ( `RSC Payload that Client recieves` looks like this ) ↓

```js
0:["Ghpc419pj7pbJRqNxkRTJ",[
  ["children","cabins","children","__PAGE__"]
]]

2:["$","meta","0",{
  "name":"viewport",
  "content":"width=device-width"
}]

4:["$","div",null,{
  "children":[
    ["$","h1",null,{
      "children":"Cabins"
    }]
  ]
}]

6:"$Sreact.suspense"

7:["$","div",null,{
  "className":"grid sm:grid-cols-1 md:grid-cols-2"
}]

8:I[
  7716,
  [
    "326",
    "static/chunks/326-3a855edfc7b89d3c.js",
    "413",
    "static/chunks/413-xxxxxxxx.js"
  ]
]
```

- Basically the `Component Tree` but 🔑 `transformed to a JSON like Data Structure` .

- 📍 Its just like `JSON` NOT `JSON` . ( for `easily stream the Data from Server to Client` ) .

- Looking at the 4, 6 look some reperesntation of `DOM Elements` being sent  
  And notice that how all things being string `meaning that Everything has been Serialized` .

- 8 has `URL`s to `Some Scripts`, which are part of these imaginary placeholders for each  
  `Client Component` . ( 🔑 Proof that React sent all this suff `from Server to Client` ) .

🔑 Speacking of `Server` & `Client`, Notice that both of thesse terms  
⛔ Are NOT `Server` & `Client` in typical sense of a `Web Server` & `Brower` .  
✅ Really a `React Server` & `React Client` we see more about it later ( When we talk about 🔑 how `RSC` Relates to `Server-Side Rendering` because they are not the same thing ) .

5. on the `Client ( React Client )` this is where the `Client Components` finally rendered as well also `resulting a new React Elements` .  
   With this we now have the C`omplete Final Virtual DOM on the Client ready to be Commited to the DOM in the usual way that we already now of` .

So 🔑 `Rendering in RSC` is similar to `Rendering in Traditional React ` But :  
• It's done in `2 Steps` .
• In 2 different environments ( `Server` & `Client` ).

Why this complex proccess ❔ Why RSC Payload ❔ `Why not render Server Components as HTML` and send that `HTML` to the Browser ❔  
💡 :  
• `React wants to describe the UI as Data` `not as already finished HTML` .  
That's the whole reason why `Data Structures` like `Virtual DOM` And `Fiber Tree` exist on the first place .  
In the case of the 🔑 `RSC` `Reperesenting the UI as Data` Even on the `Server` gives the  
React the ability to corectly `react to Re-renders of Server Components` .  
Means `Whenever the Server Components Re-renders and produces new React ELement` that Element  
`Can Merged (Reconcile) into the Already Exisiting virtual DOM on the Client`( `step 5` )  
So 🔑 When a Server Component Re-rendered a new RSC Payload is generated and send to the Client  
Where 🔑`React can then Reconcile` The `current Tree on the Client` with the `new Tree that comming from the Server` .  
Being able to `Reconcile` a new Tree with an exisiting Tree on Re-render is reallt whats React is all about ( Core Idea is also work with `Server Components` ) .  
• It allows React to 🔑 `🟩 Preserve the UI State as a new Tree comes in from the Server`  
Instead `if just a HMTL would be sent` `🟥 the Entire UI had to be Replaced with that new HTML and all the UI State Would be lost` .  
So to avoid that React comes with this `2 Step Rendering Mechanism` and the Concept of `RSC Payload` .

A Simplified Review ↓

`Traditional React` :

```text
Component Tree
↓
↓ Render
↓
Virtual DOM
↓
↓ Commit
↓
DOM Elements ( reperesenting the Original Component Instance Tree )
```

`React With RSC` :

```text
Component Tree with Server & Client Components ( Located on the Server )
↓
↓ Render ( Step 1 : Rendering only the Server Components )
↓
Virtual DOM of already rendered Server Components ➕ Un-rendered Sub-trees of Client Components
( Both Exists on the same Data Structure ( RSC Payload ) )

In this RSC Payload There is some information for each Client Component that is
Essential for React to Render this Components on the Client later

RSC Payload for each Client Component
1. Hole where CC will render .
2. Serialized Props passed from a Parent Server Component if that's the case .
3. URL Pointing to the script that contains the Component Code
↓
↓ Render ( Step 2 : Executed Sevrer Components & Un-executed Client Components are now on the Client  )
↓
This is Identical to the Traditional React
Now it's to render the Client Components React now have the complete Virtual DOM ready
to be Commited to the Actual DOM
↓
↓ Commit
↓
This is Identical to the Traditional React ( DOM Elements )

```

- 🔑 Thesse steps are not as `Sequential of as Blocking` as it may aprear from this diagram  
  1 Step doesn't wait for the other one to finish  
  Instead completed work on the `Server` is `Streamed` to the `Client  right away` and `Integrated seemlessly into the  Tree in the Client 🔑 over time` ( Making poccess faster and fluid for the user )

- Initial Idea of `UI = f(data, state)`  
  ⛔ This way of describling how UI is generated is `not 100% Correct` based on what we've learned here  
  ✅ So UI is not a function of the `Data` and `State` `at the same time`, Instead in this 2 Step Proccess  
   UI is first `function of Data` and only then `later of UI State` → `UI = f(data)(state)`  
   In other word `Data is the input of the Hypothetical function` and `State in the input of the function that is  returned form that first step` .

`GPT Summary` :

| Traditional React  | React with RSC                                                                                |
| ------------------ | --------------------------------------------------------------------------------------------- |
| **Component Tree** | **Component Tree containing Server Components (SC) and Client Components (CC) on the server** |
| ↓ Render           | ↓ Render (Step 1: Render only Server Components)                                              |
| **Virtual DOM**    | **RSC Payload**                                                                               |
|                    | Contains:                                                                                     |
|                    | • Rendered output of Server Components                                                        |
|                    | • References to unrendered Client Components                                                  |
|                    | • Both represented in a single tree structure                                                 |
|                    |                                                                                               |
|                    | For each Client Component, the payload contains:                                              |
|                    | 1. Placeholder ("hole") where the component will render                                       |
|                    | 2. Serialized props from Server Components                                                    |
|                    | 3. URL/module reference to the JavaScript bundle containing the component code                |
| ↓ Commit           | ↓ Streamed to the client                                                                      |
| **DOM Elements**   | ↓ Render (Step 2: React resumes rendering on the client)                                      |
|                    | React now has:                                                                                |
|                    | • Server-rendered UI from the RSC payload                                                     |
|                    | • Client Component code downloaded from referenced chunks                                     |
|                    | • Serialized props                                                                            |
|                    |                                                                                               |
|                    | React builds the complete Virtual DOM                                                         |
|                    | ↓ Commit                                                                                      |
|                    | **DOM Elements**                                                                              |

`More detailed comparison` :

| Phase                          | Traditional React             | React with RSC                               |
| ------------------------------ | ----------------------------- | -------------------------------------------- |
| Data Fetching                  | Usually client-side or SSR    | Primarily in Server Components               |
| Initial Render                 | Entire tree rendered together | Server Components rendered first             |
| Virtual DOM Creation           | Single step                   | Two-step process                             |
| Component Code Sent to Browser | All component code            | Only Client Component code                   |
| Client Components              | Not applicable                | Represented as references in the RSC payload |
| Network Transfer               | HTML + JS                     | RSC Payload + selective JS chunks            |
| Hydration                      | Whole tree                    | Only Client Components hydrate               |
| Streaming                      | Optional                      | Core feature                                 |

`RSC Payload Example` :

| Client Component Information Stored in Payload | Example                                   |
| ---------------------------------------------- | ----------------------------------------- |
| Placeholder location                           | "Render `<Counter />` here"               |
| Serialized props                               | `{ initialCount: 0 }`                     |
| Module reference                               | `"static/chunks/326-3a855edfc7b89d3c.js"` |
| Component ID                                   | `7716`                                    |

`Rendering Timeline` :

| Traditional React  | React with RSC                   |
| ------------------ | -------------------------------- |
| Render everything  | Render Server Components         |
| Create Virtual DOM | Generate RSC Payload             |
| Commit DOM         | Stream payload to client         |
| Hydrate            | Download Client Component chunks |
| Done               | Render Client Components         |
|                    | Commit DOM                       |
|                    | Hydrate Client Components        |

`Mental Model: UI = f(data, state)` :

Your revised model can be expressed as:

| Traditional View                             | RSC View                                          |
| -------------------------------------------- | ------------------------------------------------- |
| `UI = f(data, state)`                        | `UI = f(data)(state)`                             |
| Data and state appear as simultaneous inputs | Data is processed first on the server             |
| Single rendering phase                       | Two rendering phases                              |
| State participates immediately               | State only matters once Client Components execute |

More explicitly:

```
Server:
data
 ↓
f(data)
 ↓
RSC Payload

Client:
RSC Payload
 ↓
g(state)
 ↓
Interactive UI
```

or:

```
UI = f(data)(state)
```

Where:

- f(data) = Server Component rendering (produces the RSC payload)
- (state) = Client Component rendering/hydration (adds interactivity)

This captures the key RSC idea that data-driven rendering happens first on the server, while state-driven rendering happens later on the client.
