# What is Middleware in Next.js

one of the important Feature of **Next.js** that we're gonna need to implement  
`Auhtorization` is 🔑 `Middleware` .

Let's learn what **Next.js** `Middleware` is and how it works .

As usual `Middleware` is some sort of program that sits between 2 things, and in the case  
of **Next.js** a `Middleware` is a function that sits between :

1. Incoming Request
2. Response

```mermaid
flowchart LR
    A[Incoming Request] --> B[Middleware]

    B -->|Allow| C[Next.js Route / Page]
    B -->|Redirect| D[Login Page]
    B -->|Rewrite| E[Different Route]
    B -->|Block| F[Error Response]

    C --> G[Response]
    D --> G
    E --> G
    F --> G
```

```mermaid
mindmap
  root((Next.js Middleware))
    Definition
      Sits between Request and Response
      Runs before a route is reached

    Receives
      Incoming Request

    Can Do
      Authentication
      Authorization
      Redirect
      Rewrite
      Add Headers
      Logging

    Authentication Example
      User requests protected page
      Middleware checks session
      Allow access
      Or redirect to login

    Result
      Route/Page/API runs
      Response is returned
```

In other words **Next.js** `Middleware` allows us to run some code based on the **incoming Request**  
But before the **Response** is completed .

The way it works is that :

- By default : `Middleware` runs `before every single Route` in our **Next.js** app  
  We can use a so-called 🔑`macher` to specify which `Route`s the `Middleware` shoukd run  
  But the imprtant point is that `Middleware` always :
  - Runs `after the Request`
  - `Before` the `Route` the user is visiting `is Rendered and sent back`

- So we can imagine a `Middleware` is being a `Chunk of Code` that we paste into `every single Route` so into every `page.tsx` Component .  
  But instead of doing that that `Chunk of Code` is in `one Central Place` that `Runs before every Route` which is exactly the `Middleware`
  - 🚀 This way we can keep our Components clean aand leave that common logic in a Central Place

- Central Place Needs to be one and exactly `one Middleware function` that needs to be exported form `middleware.ts`,  
  🔑`middleware.ts` in the `Project Root Folder`  
  ⛔ Not the app Folder
  ✅ The Root Folder really

Now the question is why do we need this ❔  
💡 :  
The main function of `Middleware` which powers many different use cases is :

- Reading incoming `Coockies`
- Reading incoming `Headers`
- As well as setting `Coockies` & `Headers` on the `Response`

This enables us to implement features such as :

- `Authenication`
- `Authorization`
- `Server-Side Analytics`
- `Redirect based on geolocation`  
  👀 : for example Internationalization, A-B Testing
- etc ...

🔑 `One exception` to the idea that `Middleware Runs before a Route is Rendered`  
So let's talk about the fact that :

- `Middleware` always need to produce a `Response` which can happen in 2 ways
  1. The first and more common way to produce a `Response` is every thing we just talked about  
     Which is the `Middleware` function `Re-directs` ( `Re-writes` ) to some Route in our app .  
     or in other words that the `Middleware` Runs before Routes are Rendered .
  2. The second way to produce a `Response` is to `directly send a JSON Response` to the `Client` .  
     We `can still Read and Set` `Coockies` and `Headers` but in this case the `Route` wont ever be `Reached` and `Rendered` .  
     So it's completely By-passed .  
     This can be useful when all we want to do is to `send some Data as JSON`, Like an API  
     Even though we already have Rotue Handlers for that as we learned previously .  
     So most of the time we won't be using this .
