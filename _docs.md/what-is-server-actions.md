# What are Server Actions

In order to allow Users to perform some actual `actions` in **Next.js** apps  
The `React Server Components` **Archtecture** gives us something called 🔑 `Server Actions` .

What `Server Actions` are ❔ How they work ❔ and how we use them in pratice ❔  
From start on of or goals in using `Next.js` has beem to easily build `Interactive full-stack` apps  
With React .  
And to do that React Team give us the `RSC Architecture` .

Up until this point we've been doing :

- All the `Data Fetching` using `Server Components` :  
  However `Data Fetching` is not all that we want our application to do  
  We also want application to be **Interactive** so we want them to be able to handle  
  `User Input` so to do something as the result of Users Interacting with the app

So far all our application does is to `Fetch Data` from a Database and Render that Data  
Using different strategies .  
But now we want a way for Users to `Interact` with that Data so to create **new Data** or to **Update** or **change existing Data** .  
Those kind of Operation is what we call 🔑`Mutations` .

- The `RSC Architecture` for `Mutations` we have `Server Actions`  
  So withing that `RSC Architecture`, `Server Actions` are the missing piece that unlocks  
  Building `Interactive full-stack` apps .

🧠 Idea behing `Server Actions` are really simple :

- They are just 🔑`A-synchronous functions that run exclusively` on the `Server`  
  They are very easily created by adding a new `use server` Directive either to the top of a function  
  In a `Server Component` .  
  Or to the top of a `Standalone file` for which we can export `Multiple Server` Actions .

So that was `2 Options` for defining or creating Server Actions .

1. `Server Actions` can be defined right inside a `Sevrer Component`  
   Where they can then be used :

- directly
- 🔑🔑 or passed as a `Prop` to a` Client Compoennt`

🧠 Remember How we usually cannot `pass functions` as `Props` to `Client Components`  
🔑🧠 But `Server Actions` are exception for that Rule .  
So `Server Actions` can flow from the `Server` to the `Client` and be used there .

---

Myself : does it make it leaked to the Browser ❓  
💡 ( GPT ) :  
So the mental model is:
A Server Action passed to a Client Component is not the function itself. It's a secure server-side function reference. The browser gets a handle that can invoke the action, but not the action's source code or secrets.

---

But again they can just be **invoked** right in the Server `Components` in which they are created .

2. 🟩 ( Recomended way ) Second place in which `Server Actions` can be created is in a `Dedicated Server Action Module` .  
   Which needs to start with `use server` Directive .  
   Then all the function that we export from that file simply become Sevrer Actions which can then be `imported` into any `Server Component` or `even Client Component` .

- This way all the `Mutation` stored in 🚀 `one Central Place`,  
  It can also be Multiple files but it's common to have just 1, unless we have a huge application .

🚩 `use server` & `use client`  
`use server` :  
✅ only for `Server Actions`
⛔ Not for `Server Components`  
🧠 Remember `Server Components` are the `Default Components` and they don't require any Directive .

`use client` :  
Let's say we are on a `Server` now, In a `Server Component`  
The `use client` Directive is then like a 🔑 `bridge` that allows our code cross from  
the `Server` to the `Client` (`<script>` tag), This is similar to including a script URL  
with the `<script>` tag in an HTML file that is `sent to the Browser` .  
🚩 On the other hand `use server` Directive is the other around so it 🔑 `bridges` the gap  
From `Client` to `Server` (`API endpoint`) Basically allowing the Client to talk to the Server .  
So in sense its like an `API endpoint` which allows Front-End applications to do exactly that  
So to `talk from the Client` to the `Server` .  
🔑 So is in those cases where essentially we need an `API Endpoint` that the  
`use server` Directive is needed .  
🔑⛔ Again not in `Server Components` because these don't bridge anything they are already on the `Server` anyway .

So `these directive` being like a `bridge over the gaps` between `Server` and `Client` in these both Directions .  
Is a great way of understanding what these 2 Directives are and why they are needed .  
Now speaking of `API Endpoints` that's necessary exactly what `Server Actions` are .

`Behind the Scenes` :  
The way `Server Actions` work is that **Next.js** 🔑🧠 `Automatically create an API Endpoint`  
For each `Server Action`s that we create .  
So each `Server Action`s basically 🔑🔑`gets its own URL` `which is sent to the Client`  
So it's important to note that the function itself 🔑`never reaches the Client` .  
only the 🔑`URL` .  
This means that the 🚀 `code itself will always stay on the Server` and therefore  
in 🚀 `Server Actions` it's 🔑`safe to directly connect to Database`, 🔑`use Secret API Keys` and so on ...
Again it's impossible that the code is leaked to the Browser .

Now whenever a `Server Action` is **invoked**, So when it's called `as a result of a User Interaction` .  
Behind the scenes :  
A `POST Request` will be made to the `End Point` and 🔑`all Inputs that are send along the Request will be Serialized` .  
But as developers, We never see or use an `API Endpoint` or a `URL` it's all abstracted away in the `Server Action` .  
So all we see and use is the function itself which looks just like any other `Regular Function` .  
So we don't need to deal with the `API` that `Next.js` creates behind the sccenes .

📝 :  
In summary now that we know how they work, We can just think of `Server Actions` as  
`Automatically created API Endpoints` .  
🚀 The big benefit of `Server Actions` is that we no longer need to create a `Separate API` or  
`Next.js Route Handlers` in order to `Mutate Data` .  
Instead we just use this amazing new Feature that's part of the `RSC Architecture` .

The way in which `Sevrer Actions` work implies that `Sevrer Actions` do 🔑 require a  
🔑 `Running Web Server`, So unlike the ✅ `Server Components` `which could in theory run on build time` .  
⛔ But `Server Actions` do not work on `build time`  
So without the `live Server` there would be `no API Endpoint` to be called and to be executed as the response to Users Interacting with the application .

`Server Actions` typiclly used to handle 🔑 `form submissions`  
Meaning that we can use `Server Actions` as an `action attribute` of a regular `form` Element  
No matter if that form is placed in a `Server` or `Client Components` .  
🔑 this interaction between `forms` and `Server Actions` are one of the Special things about `Server Actions` .  
It just 🔑`make the forms` work 🚀 `without any additional code on the Front-End` .  
🧠 Again it doesn't even matter if that `form` is a `Server Component` or a `Client Component` .  
So `forms` are 🔑 `Automatically take all the formData` and send it to the `Server Action` in `a Serialized form` Using the provided `API Endpoint` behind the scenes .  
And the `Server Action can then repsond` if we want, and 🔑`we can handle that response` as we'll see later .

Beside `forms`, `Server Actions` can also be called just like Regular functions in :

- 🔑`Event Handler` ( only `Client Components` )
- 🔑`useEffect` ( only `Client Components` )

This of course only works on the `Client` as only `Client Components` are Interactive .

In terms of what we do in `Server Actions` :

- 🧠 As we already learned their goal mosly is to `Perform Data Mutations` So  
  • Creating
  • Updaing  
  • Delete  
  Just like when we build owr own API

- When the underlying Data of our page changes the UI must update as well right ❔  
  💡 :  
  However since that  
  ⛔ Is not stored as State on the `Client`, 🔑🔑`we do not Update the UI by Updating State`  
  ✅ Instead what we do is to 🔑🔑`Manually Relavidate the Data Cache`, Whenever we perform `Data Mutation` .  
  `revalidatePath` & `revalidateTag`

🔑 So `Server Actions` are tightly integrated into the **Next.js** `cachigng` & `revalidating` system .  
And so we can easily 🔑`Re-validate the cache on demand` with :

- `revalidatePath`
- `revalidateTag`

Just as we've talked bout in the caching lecture .

Any way in `Server Actions` we can also work with 🔑`Coockies` and really run any other code that we want as long  
As it relevant to the `Action` that we're performing .  
But no matter what we do, we need to keep in mind that this code is effective running on our Back-End ( Server Actions ) and therefore we need to make sure that the User is  
🔑`Authorized` to perform the `Action` .  
And we need to assume that Inputs are 🔑`Un-safe` just like we do in Regular Back-End developement .
