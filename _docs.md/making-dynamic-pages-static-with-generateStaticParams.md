# Making Dynamic Pages Static With generateStaticParams

Leting Next.js knows about all the possible `Dynamic Segments`, So that we can then export those pages as `Static pages` .

Again because no way of knowing this different `cabin Id`s beforehand, so at `build time` .  
Therefore each of the `pages` needs to be build at `Request Time`, So a new for each `new incoming Request` .

we only have `8 cabins` , wso we only care about for this `8 Id`s :

- cabins/`77`
- cabins/`78`
- cabins/`78`
- ...

But what ,atters is that we only care about these `8 Id`s .  
We now them beforehand, All we have to do now is to tell Next.js about these 8 ids  
Then if the Next.js knows that it should only `Pre-render`  
this page → `📂app → 📂cabins → 📂[cabinId] → 📄page.tsx` with 8 different Ids then it can do that .  
Or in other words if we tell Next.js about the possible set of Ids that this `Dynamic Segment` can take here  
Then ✅🔑 Next.js will be able to render those `8 pages` as `Static pages` as well  
And `so then all our pages will be Static` and we could then export or we could `generate the 🔑entire site as a Static site` and deploy it very easily on any `Static Hosting Provider that we want` .

```tsx
export async function generateStaticParams() {
  const cabins = await getCabins();

  // we need to return aan object with the cabin.id Property
  return cabins.map((cabin) => ({
    cabinId: cabin.id.toString(),
  }));
}
```

If cabins looks like this:

```tsx
const cabins = [
  { id: 1, name: "001" },
  { id: 2, name: "002" },
  { id: 3, name: "003" },
];
```

then:

```tsx
return cabins.map((cabin) => ({
  cabinId: cabin.id.toString(),
}));
```

will produce:

```tsx
[{ cabinId: "1" }, { cabinId: "2" }, { cabinId: "3" }];
```

- Note that it's just example of output

```md
✓ Collecting page data using 3 workers in 1102ms  
 Generating static pages using 3 workers (0/18) [= ]Raw cabinId: 77
Number: 77
Raw cabinId: 78
Number: 78
Generating static pages using 3 workers (7/18) [ ===]Raw cabinId: 80
Number: 80
Raw cabinId: 79
Number: 79
Raw cabinId: 81
Number: 81
Raw cabinId: 82
Number: 82
Raw cabinId: 83
Number: 83
Raw cabinId: 84
Number: 84
✓ Generating static pages using 3 workers (18/18) in 1481ms
✓ Finalizing page optimization in 12ms

Route (app)
┌ ○ /
├ ○ /\_not-found
├ ○ /about
├ ○ /account
├ ○ /account/profile
├ ○ /account/reservations
├ ○ /cabins
├ ● /cabins/[cabinId]
│ ├ /cabins/77
│ ├ /cabins/78
│ ├ /cabins/79
│ └ [+5 more paths]
└ ○ /icon.png

○ (Static) prerendered as static content
● (SSG) `prerendered as static HTML (uses generateStaticParams)`
```

- Now `all of our Routes` are `Pre-rendered`, So we have `no Dynamic Routes` here anymore .

- 🚀 This way this Route → /cabins/[cabinId]  
  Now `Entirely Statically Generated` .

- Since all of our `Rotues` are `Static` now, We can do 🔑`Static Site Generation ( SSG )`  
  we'll see in next lecture .
