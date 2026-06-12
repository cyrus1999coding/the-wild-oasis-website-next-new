# Streaming Route Segments With loading.js File

Implement more specific `loading.tsx` File only for the cabins Route.

💡 : Just like other `Convention Files`, Creating another `loading.tsx`  
But close to the Route on which we want to actually show it .

🔑 Having any `loading.tsx` File in Project Actives `Streaming`  
Which `will Require JavScript to be enabled in the Browser` .

Some of the content may not do have anyhting with the API ( no Data fetching required for them ) .  
Basically what we want is they to `be rendered like Initially`, and we could have the  
`Loading Indicator` Only for `cabins` ( `Data that is being Fetched` ) .
So we want more granular control where we render the Loading Indicator, we need Featured called 🔑`Suspense` which is a `React Feature` for that .
