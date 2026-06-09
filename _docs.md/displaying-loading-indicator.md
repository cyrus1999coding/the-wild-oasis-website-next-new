# Displaying a Loading Indicator

How to easily show the `loading indicator` whenever some pages `loading the Data` .

Another `Convention File` which is `loading.tsx`.

with the `loading.tsx` file, we can diplay an instant loading state that will `Immediately renedered on the Server` `while the Content of a Route loads` .  
And as soon as the Content has been loaded it gets Automatically gets swapeed in once it has arrived .

Behind the scenes ( Using `renderToReadableStream` Instead of `renderToString` function ) :  
The `loading.tsx` file activates 🔑 `Steaming` basically the `Data will be streamed` from  
The `Server to the Client` Automatically `and not sent is one go` .

🔑 `Streaming` will not work when the user has `JavaScript` disabled .

🔑 We can activates `Streaming` for individual Components using `Suspense`  
if we want more granular apprach we would have to use `suspence` for that .