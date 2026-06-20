# Updating the Profile Using a Server Action

Allowing Guests to update ther profile

`📂account → 📂profile →📄page.tsx` :

```tsx
import SelectCountry from "@/app/_components/SelectCountry";
import UpdateProfileForm from "@/app/_components/UpdateProfileForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Update Profile",
};

export default function Page() {
  // CHANGE
  const countryFlag = "pt.jpg";
  const nationality = "portugal";

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-4">
        Update your guest profile
      </h2>

      <p className="text-lg mb-8 text-primary-200">
        Providing the following information will make your check-in process
        faster and smoother. See you soon!
      </p>

      <UpdateProfileForm>
        <SelectCountry
          name="nationality"
          id="nationality"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
          defaultCountry={nationality}
        />
      </UpdateProfileForm>
    </div>
  );
}
```

- already has the `<UpdateProfileForm>` component .
- 🧠 Remember that this `<UpdateProfileForm>` is a `Client Component`, So we used that special technique  
  Where we pass a `Server Component` ( `SelectCountry` ) as a Prop to a `Client Component` ( `UpdateProfileForm` )

`UpdateProfileForm` :

```tsx
"use client";

// import SelectCountry from "@/app/_components/SelectCountry";
import { useState } from "react";

import { ReactNode } from "react";

type UpdateProfileFormProps = {
  children: ReactNode;
};

function UpdateProfileForm({ children }: UpdateProfileFormProps) {
  const [count, setCount] = useState();

  // CHANGE ( Later we fix this ↓ )
  const countryFlag = "pt.jpg";
  const nationality = "portugal";

  return (
    <form className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col">
      <div className="space-y-2">
        <label>Full name</label>
        <input
          disabled
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <label>Email address</label>
        <input
          disabled
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="nationality">Where are you from?</label>
          <img
            src={countryFlag}
            alt="Country flag"
            className="h-5 rounded-sm"
          />
        </div>

        {/* Needs to be passed as Prop to work  */}
        {/* <SelectCountry
        name="nationality"
        id="nationality"
        className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
        defaultCountry={nationality}
        /> */}
        {children}
      </div>

      <div className="space-y-2">
        <label htmlFor="nationalID">National ID number</label>
        <input
          name="nationalID"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
        />
      </div>

      <div className="flex justify-end items-center gap-6">
        <button className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300">
          Update profile
        </button>
      </div>
    </form>
  );
}

export default UpdateProfileForm;
```

- This is the one that we're going to be using to allow the users to Update their profile

Let's start by getting the `Guest Data` in this page → `📂profile →📄page.tsx`  
So that we can then pass it into the `Client Component` → `UpdateProfileForm`

`📂profile →📄page.tsx` :

```tsx
import SelectCountry from "@/app/_components/SelectCountry";
import UpdateProfileForm from "@/app/_components/UpdateProfileForm";
import { auth } from "@/app/_lib/auth";
import { getGuest } from "@/app/_lib/data-service";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Update Profile",
};

export default async function Page() {
  const session = await auth(); 🟩
  const guest = await getGuest(session?.user.email); 🟩

  // CHANGE
  // const countryFlag = "pt.jpg";
  // const nationality = "portugal";

  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-4">
        Update your guest profile
      </h2>

      <p className="text-lg mb-8 text-primary-200">
        Providing the following information will make your check-in process
        faster and smoother. See you soon!
      </p>

      <UpdateProfileForm guest={guest}> 🟩
        <SelectCountry
          name="nationality"
          id="nationality"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
          defaultCountry={guest.nationality} 🟩
        />
      </UpdateProfileForm>
    </div>
  );
}
```

- 🧠 Remember : Earlier we mentioned that we're gonna store the `Guest Id` right in the `session`  
  Because that would then help us to Update the Guest Profile

and then getting that guest in the `UpdateProfileForm`

`UpdateProfileForm` :

```tsx
"use client";

import type { Guest } from "@/types"; 🟩
// import SelectCountry from "@/app/_components/SelectCountry";
import { useState } from "react";

import { ReactNode } from "react";

type UpdateProfileFormProps = {
  children: ReactNode;
  guest: Guest; 🟩
};

function UpdateProfileForm({ children, guest 🟩 }: UpdateProfileFormProps) {
  const [count, setCount] = useState();

  const { fullName, email, nationality, nationalId, countryFlag } = guest; 🟩

  // CHANGE ( Later we fix this ↓ )
  // const countryFlag = "pt.jpg";
  // const nationality = "portugal";

  return (
    <form className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col">
      <div className="space-y-2">
        <label>Full name</label>
        <input
          disabled
          defaultValue={fullName} 🟩
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <label>Email address</label>
        <input
          defaultValue={email} 🟩
          disabled
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="nationality">Where are you from?</label>
          <img
            src={countryFlag}
            alt="Country flag"
            className="h-5 rounded-sm"
          />
        </div>

        {/* Needs to be passed as Prop to work  */}
        {/* <SelectCountry
        name="nationality"
        id="nationality"
        className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
        defaultCountry={nationality}
        /> */}
        {children}
      </div>

      <div className="space-y-2">
        <label htmlFor="nationalId">National ID number</label>
        <input
          defaultValue={nationalId} 🟩
          name="nationalId"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
        />
      </div>

      <div className="flex justify-end items-center gap-6">
        <button className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300">
          Update profile
        </button>
      </div>
    </form>
  );
}

export default UpdateProfileForm;

```

Now we're ready to set up our `Server Action` .  
🧠 Rmember how we saied that we can write `Server Action`s in 2 places :

1. Writing them right inside the Component ( 🔑 that `component` `must be a Server Component` )  
   But here it doesn't work because `<UpdateProfileForm>` is a `Client Compoennt` .

2. Having a 🔑`Standalone Module`, which we have to do here .

`📂_lib → 📄actions.ts` :

```ts
"use server";

import { signIn, signOut } from "./auth";


export async function updateProfile() { 🟩
  console.log("Sevrer Action")
}


export async function signInAction() {
  await signIn("google", { redirectTo: "/account" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}

```

- Every thing that we exported form here because the `"use server"` Directive  
  Will become `Server Actions` .
- All of these functions must be `async function`s

Now how do we `invoke` this `updateProfile` **Server Action** ❔  
🧠 we learned that there are multiple ways of doing so :

- Most important one and also the best one is to use a `Server Action` as an  
  `action attribute` of a `<form>`

So ↓

`UpdateProfileForm` :

```tsx
"use client";

import type { Guest } from "@/types";
// import SelectCountry from "@/app/_components/SelectCountry";
import { useState } from "react";

import { ReactNode } from "react";
import { updateProfile } from "../_lib/actions"; 🟩

type UpdateProfileFormProps = {
  children: ReactNode;
  guest: Guest;
};

function UpdateProfileForm({ children, guest }: UpdateProfileFormProps) {
  const [count, setCount] = useState();

  const { fullName, email, nationality, nationalId, countryFlag } = guest;

  // CHANGE ( Later we fix this ↓ )
  // const countryFlag = "pt.jpg";
  // const nationality = "portugal";

  return (
    <form
      action={updateProfile} 🟩
      className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col"
    >
      <div className="space-y-2">
        <label>Full name</label>
        <input
          disabled
          defaultValue={fullName}
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <label>Email address</label>
        <input
          defaultValue={email}
          disabled
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="nationality">Where are you from?</label>
          <img
            src={countryFlag}
            alt="Country flag"
            className="h-5 rounded-sm"
          />
        </div>

        {/* Needs to be passed as Prop to work  */}
        {/* <SelectCountry
        name="nationality"
        id="nationality"
        className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
        defaultCountry={nationality}
        /> */}
        {children}
      </div>

      <div className="space-y-2">
        <label htmlFor="nationalId">National ID number</label>
        <input
          defaultValue={nationalId}
          name="nationalId"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
        />
      </div>

      <div className="flex justify-end items-center gap-6">
        <button className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300">
          Update profile
        </button>
      </div>
    </form>
  );
}

export default UpdateProfileForm;
```

- Now whenever the `<form>` is submitted now, this Server Action ↓

  ```ts
  export async function updateProfile() {
    console.log("Sevrer Action");
  }
  ```

  Will get called .

  And in the console we'll see that

- 🔑 Notice that how earlier the page get's Full Re-load which basically default thing that happens on  
  An `HTML <form>` .  
  But now since we have that `Server Action` ( `updateGuest` ) wired up that no longer happens and  
  🚀 Instead our `Server Action` is called .  
  🧠 Remember that behind the scenes what this does is to create a `POST Request` to the URL that  
  has been created for this function `updateGuest`, So basically an `API Endpoint` that **Next.js**  
  Automatically created for us .

Now how do we get this Data in this form inside the Server Action ❔  
💡 :  
🚀 : We don't have to do anything at all, that the big beauty of using Server Actions like this .  
So we don't need any Additional JavaScript here .  
And no Additional State at all .  
This `<form>` → `<UpdateProfileForm>`  
Simply 🔑 Automatically `pass all the formData` right into this function → `updateGuest`  
🔑🔑 Using the `Native formData API`

So let's get that Data on `Server Action` ↓

```ts
export async function updateGuest({ formData }) {}
```

- In order this to work each of the Inputs in the `<form>` → `<UpdateProfileForm>`  
  Should have a `name` Attribute .  
  And it needs it because in 🔑 `formData`, `Each field` will simply be identified by the `name` Attribute  
  that we give it in the form

  which i take care of

✅ For now every thing is currectly set up  
• All of our Input fields have a `name` Attribute, Like the Database `filds`

So all of these `value`s and the `name`s will be passedinto the `form action` and so  
Then we receive that there , and we cann it `formData`

```ts
export async function updateGuest({ formData }) {
  console.log(formData);
}
```

```ts
export async function updateGuest(formData: FormData) {
  console.log(formData);
}
```

```js
FormData {
  '$ACTION_ID_408a69a81da5778f1fc4d9bfe1023405d40ca1c335': '',
  nationality: 'Belgium|🇧🇪',
  nationalId: '123123123'
}
```

- `$ACTION_ID_408a69a81da5778f1fc4d9bfe1023405d40ca1c335': ''` :  
  **Next.js** Needs it behind the scenes
- What's really matters to use is the :
  - nationality
  - nationalId
- Rest of the Data → `fullName`, `email`  
  ⛔ Is not on the console, 💡 Because these `fields` are grayed out and 🔑`disabled`  
  It might be reason that this Data is then not even sent to the `Server Action` .
- nationality: 'Belgium|`🇧🇪`' :  
  This value `🇧🇪`→ `American Samoa|https://glafcdn.com/as.svg`  
  This is the output of the `<UpdateProfileForm>` and notice how in this string  
  we 🔑`Encode` Not only the Country that selected but then also after this `|` There is  
  The `URL` of the country .  
  🧠 `<SelectCountry />` :

  ```tsx
  import { getCountries } from "@/app/_lib/data-service";
  import type { Country } from "@/types";

  type SelectCountryProps = {
    defaultCountry: string;
    name: string;
    id: string;
    className?: string;
  };

  async function SelectCountry({
    defaultCountry,
    name,
    id,
    className,
  }: SelectCountryProps) {
    const countries: Country[] = await getCountries();

    const selectedCountry = countries.find(
      (country) => country.name === defaultCountry,
    );

    const defaultValue = selectedCountry
      ? `${selectedCountry.name}|${selectedCountry.flag}`
      : "";

    return (
      <select
        name={name}
        id={id}
        defaultValue={defaultValue}
        className={className}
      >
        <option value="">Select country...</option>

        {countries.map((c) => (
          <option key={c.name} value={`${c.name}|${c.flag}`}>
            {" "}
            🟩
            {c.name}
          </option>
        ))}
      </select>
    );
  }

  export default SelectCountry;
  ```

  - Here each `option` will get as `value` the Country `name` and then `|` and then the `Country flag`
  - 🔑 This is the trick is to encode both the `country name` & `flag` into a single value and later in the  
    `Server Action` we can simply split that back up .  
    And get both of the `country name` & `flag`

So we have eevrything nicely set up, so now let's build the `Server Action` itself .

🔑 As we saied keep mind that heer we are really on the `Back-End`, So we're doing `Back-End` Development here .  
 So we need to always make sure of 2 things :

1. That the User who is **invoking** the `Server Action` actually has the `Authorization of doing the Action` .  
   That the `Server Action` suppose to do .
2. We always need to `treat all the Inputs` as 🔑`Un-safe`

So let's start by `Authentication` & `Authrization` part

```ts
export async function updateGuest(formData: FormData) {
  // because we're on the Server we can use auth() function
  const session = await auth();

  if (!session) throw new Error("You must be logged in");

  console.log(formData);
}
```

- In `Server Action`, It's common to ⛔ not to use the `Try`, `Catch` Declaration but instead  
  ✅ We throw Errors right into the Function Body and they will then just be caught by the `Closest Error Boundary` .  
  Which in this case is → `📂app → 📄error.tsx` which we set up way back .  
  `error.tsx` :

  ```tsx
  "use client";

  import Button from "@mui/material/Button";

  export default function Error({
    error,
    reset,
  }: {
    error: Error & { digest?: string };
    reset: () => void;
  }) {
    return (
      <div className="min-h-screen flex justify-center dark:bg-gray-900 px-4">
        <div className="max-w-md w-full text-center">
          <h2 className="text-3xl font-bold text-red-600 mb-4">
            Something went wrong!
          </h2>

          <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
            {error.message || "An unexpected error occurred."}
          </p>

          {error.digest && (
            <p className="text-xs text-gray-500 mb-6">
              Error ID: {error.digest}
            </p>
          )}

          <Button
            variant="contained"
            color="warning"
            size="large"
            onClick={reset}
          >
            Try again
          </Button>
        </div>
      </div>
    );
  }
  ```

  But of course we could create a more local Error Boundary by creating a new `error.tsx` for example in the `📂account → 📂profile ` or inside the `📂account`

Let's Now grab the data from the `formData` .  
There are multiple ways of doing this but since we have 2 data points we'll just `Manually retreive` them from the `formData` using the `.get()` Method .

```ts
export async function updateGuest(formData: FormData) {
  // because we're on the Server we can use auth() function
  const session = await auth();

  if (!session) throw new Error("You must be logged in");

  const nationalId = formData.get("nationalId");
  const x = formData.get("nationalId");

  console.log(formData);
}
```

- 🔑 Again `formData` is just a `Web API`, That also works in the Browser we can check out documentation for more ( on mdn ).
- `formData.get("nationality")` :  
  🧠 Rmemeber that this `nationalId` is a string with this format → 'Belgium|`🇧🇪`'

So let's decode that :

```ts
export async function updateGuest(formData: FormData) {
  // because we're on the Server we can use auth() function
  const session = await auth();

  if (!session) throw new Error("You must be logged in");

  const nationalId = formData.get("nationalId");
  const nationalityValue = formData.get("nationality");

  if (typeof nationalityValue !== "string") {
    throw new Error("Invalid nationality");
  }

  const [nationality, countryFlag] = nationalityValue.split("|");

  console.log(formData);
}
```

Let's let's check the actual `nationalId number` again because we're gonna suppose that  
That Data is 🔑`Un-safe` .  
So for exmaple someone might have placed some ID There with `10,000` characters or numbers  
just as to fill up as much as space as possible in our Database .  
In order to check that we need to write some sort of 🔑`regex`  
and we use chat gpt for that .

```ts
export async function updateGuest(formData: FormData) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const nationalIdValue = formData.get("nationalId");
  const nationalityValue = formData.get("nationality");

  if (typeof nationalIdValue !== "string") {
    throw new Error("Invalid national ID");
  }

  const nationalIdRegex = /^[a-zA-Z0-9]{6,12}$/;

  if (!nationalIdRegex.test(nationalIdValue)) {
    throw new Error("National ID must be 6-12 alphanumeric characters");
  }

  if (typeof nationalityValue !== "string") {
    throw new Error("Invalid nationality");
  }

  const [nationality, countryFlag] = nationalityValue.split("|");

  if (!nationality || !countryFlag) {
    throw new Error("Invalid nationality format");
  }

  const updateData = {
    nationality,
    countryFlag,
    nationalIdValue,
  };

  console.log(updateData);

  // Example: you likely want something like this
  // await updateGuestInDB(session.user.email, updateData);
}
```

🐛 :

![alt text](image-32.png)

❌ 1 : Can't perform a React state update on a component that hasn't mounted yet. This indicates that you have a side-effect in your render function that asynchronously tries to update the component. Move this work to useEffect instead.

❌ 2 : Cannot read properties of null (reading 'nationality')  
`profile → page.tsx` :

```tsx
  35 |           id="nationality"
  36 |           className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
> 37 |           defaultCountry={guest.nationality}
     |                                 ^
  38 |         />
  39 |       </UpdateProfileForm>
  40 |     </div>
```

🛠💡 : Nothing serious i just had to re sign-in

So now let's see the updateData in the console

```js
{
  nationality: 'Benin',
  countryFlag: '🇧🇯',
  nationalIdValue: '123123'
}
```

And if we enter longer text inside the `nationalId` we get an error ( 🔑 `Error Boundary` ) .  
![alt text](image-33.png)

Again this is the reason that we don't need a `Try`, `Catch` block in the `Server Action` functions  
Because the error will get Automaticallt get caught by the `Closest Error Boundary` .

After submitting the form in the Network Tab we'll see :  
![alt text](image-34.png)

![alt text](image-35.png)

Notice how it is a `POST Request` .

payload :  
![alt text](image-36.png)  
Contains the values that we specified .  
and also this action ID → `_1_$ACTION_ID_408a69a81da5778f1fc4d9bfe1023405d40ca1c335`  
Which again is used internally by **Next.js**

preview :  
![alt text](image-37.png)

```text
0:{"a":"$@1","f":"","q":"","i":true,"b":"development"}
1:D"$2"
1:"$undefined"
```

This is probably the Response which again is the RSC Payload with this format here

Cookcies :  
![alt text](image-38.png)

⛔ But we an't see that `hidden URL` that has been created in the background by `Next.js` .

What we can do is to `Copy as fetch` :  
![alt text](image-39.png)

```js
fetch("http://localhost:3000/account/profile", {
  headers: {
    accept: "text/x-component",
    "accept-language": "en-US,en;q=0.9,fa;q=0.8",
    "content-type":
      "multipart/form-data; boundary=----WebKitFormBoundaryAHO9BmioGZQCyuf0",
    "next-action": "408a69a81da5778f1fc4d9bfe1023405d40ca1c335",
    "next-router-state-tree":
      "%5B%22%22%2C%7B%22children%22%3A%5B%22account%22%2C%7B%22children%22%3A%5B%22profile%22%2C%7B%22children%22%3A%5B%22__PAGE__%22%2C%7B%7D%2Cnull%2Cnull%2C0%5D%7D%2Cnull%2Cnull%2C0%5D%7D%2Cnull%2Cnull%2C0%5D%7D%2Cnull%2Cnull%2C20%5D",
    "sec-ch-ua":
      '"Google Chrome";v="149", "Chromium";v="149", "Not)A;Brand";v="24"',
    "sec-ch-ua-mobile": "?0",
    "sec-ch-ua-platform": '"Windows"',
    "sec-fetch-dest": "empty",
    "sec-fetch-mode": "cors",
    "sec-fetch-site": "same-origin",
    "x-nextjs-html-request-id": "CmDxQFivUbTOyxoJiCbCb",
    "x-nextjs-request-id": "d9e6891d",
  },
  referrer: "http://localhost:3000/account/profile",
  body: '------WebKitFormBoundaryAHO9BmioGZQCyuf0\r\nContent-Disposition: form-data; name="_1_$ACTION_ID_408a69a81da5778f1fc4d9bfe1023405d40ca1c335"\r\n\r\n\r\n------WebKitFormBoundaryAHO9BmioGZQCyuf0\r\nContent-Disposition: form-data; name="_1_nationality"\r\n\r\nAfghanistan|🇦🇫\r\n------WebKitFormBoundaryAHO9BmioGZQCyuf0\r\nContent-Disposition: form-data; name="_1_nationalId"\r\n\r\n123123123\r\n------WebKitFormBoundaryAHO9BmioGZQCyuf0\r\nContent-Disposition: form-data; name="0"\r\n\r\n["$K1"]\r\n------WebKitFormBoundaryAHO9BmioGZQCyuf0--\r\n',
  method: "POST",
  mode: "cors",
  credentials: "include",
});
```

- So the fetch Request actually really made to this URL → `http://localhost:3000/account/profile`

- But based on something here `Next.js` will figure out `exact Server Action` that should be `invoked` .

- maybe this `_1_$ACTION_ID_408a69a81da5778f1fc4d9bfe1023405d40ca1c335` is part of the `API Endpoint` but it's not really that important

All we have to do now is to Update the Data in Supbase, for htat again in our `📂data-service`  
already a function .

`📂data-service` :

```js
// The updatedFields is an object which should ONLY contain the updated data
export async function updateGuest(id, updatedFields) {
  const { data, error } = await supabase
    .from("guests")
    .update(updatedFields)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Guest could not be updated");
  }
  return data;
}
```

⛔ However, we're not going to call this `updateGuest` function from this  
`updateGuest` ( Server Action ) because that would be too confusing .  
And it doesn't make sense to having a `logic about Updating a guest` `in 2 places`  
We just placed it there so have the code but really all we want is this ↓

```js
const { data, error } = await supabase
  .from("guests")
  .update(updatedFields)
  .eq("id", id)
  .select()
  .single();

if (error) {
  console.error(error);
  throw new Error("Guest could not be updated");
}
```

So this part about the Supabase, and then what happens if there is an Error .

So

`actions.ts` :

```ts
export async function updateGuest(formData: FormData) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const nationalIdValue = formData.get("nationalId");
  const nationalityValue = formData.get("nationality");

  if (typeof nationalIdValue !== "string") {
    throw new Error("Invalid national ID");
  }

  const nationalIdRegex = /^[a-zA-Z0-9]{6,12}$/;

  if (!nationalIdRegex.test(nationalIdValue)) {
    throw new Error("National ID must be 6-12 alphanumeric characters");
  }

  if (typeof nationalityValue !== "string") {
    throw new Error("Invalid nationality");
  }

  const [nationality, countryFlag] = nationalityValue.split("|");

  if (!nationality || !countryFlag) {
    throw new Error("Invalid nationality format");
  }

  const updateData = {
    nationality,
    countryFlag,
    nationalIdValue,
  };

  // console.log(updateData);

  const { data, error } = await supabase
    .from("guests")
    .update(updatedFields)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Guest could not be updated");
  }

  // Example: you likely want something like this
  // await updateGuestInDB(session.user.email, updateData);
}
```

But here there are few thing that we need to change .

```ts
export async function updateGuest(formData: FormData) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const nationalIdValue = formData.get("nationalId");
  const nationalityValue = formData.get("nationality");

  if (typeof nationalIdValue !== "string") {
    throw new Error("Invalid national ID");
  }

  const nationalIdRegex = /^[a-zA-Z0-9]{6,12}$/;

  if (!nationalIdRegex.test(nationalIdValue)) {
    throw new Error("National ID must be 6-12 alphanumeric characters");
  }

  if (typeof nationalityValue !== "string") {
    throw new Error("Invalid nationality");
  }

  const [nationality, countryFlag] = nationalityValue.split("|");

  if (!nationality || !countryFlag) {
    throw new Error("Invalid nationality format");
  }

  const updateData = {
    nationality,
    countryFlag,
    nationalIdValue,
  };

  // console.log(updateData);

  const { data, error } = await supabase
    .from("guests")
    .update(updateData)
    .eq("id", session.user.guestId)
    .select()
    .single();

  if (error) {
    console.error(error);
    throw new Error("Guest could not be updated");
  }

  // Example: you likely want something like this
  // await updateGuestInDB(session.user.email, updateData);
}
```

- 🧠 : `.eq("id", session.guestId)`  
  That's the reason why we did that right in the `auth.ts`

  ```ts
  import NextAuth, { type NextAuthConfig } from "next-auth";
  import Google from "next-auth/providers/google";
  import { createGuest, getGuest } from "./data-service";

  const authConfig: NextAuthConfig = {
    secret: process.env.AUTH_SECRET,

    providers: [
      Google({
        clientId: process.env.AUTH_GOOGLE_ID!,
        clientSecret: process.env.AUTH_GOOGLE_SECRET!,
      }),
    ],

    callbacks: {
      authorized({ auth, request }) {
        const isLoggedIn = !!auth;
        // const isOnDashboard = request.nextUrl.pathname.startsWith("/dashboard");

        // if (isOnDashboard) {
        //   return isLoggedIn;
        // }

        return isLoggedIn;
      },

      async signIn({ user }) {
        try {
          if (!user.email) return false;

          const existingGuest = await getGuest(user.email);

          if (!existingGuest) {
            await createGuest({
              // don't forget the await otherwise Auth.js will immediately move on to the session Callback and then the getGuest try to get a use that hasn't been created yet
              email: user?.email,
              fullName: user?.name,
            });
          }

          return true;
        } catch (error) {
          console.error("Sign in error:", error);
          return false;
        }
      },

      async session({ session }) {
        const guest = await getGuest(session.user!.email!);

        session.user.guestId = guest?.id; // We can't do this is the signIn callback because at that point the session is not created yet So it needs to be this 2 step process

        return session;
      },
    },

    pages: {
      signIn: "/login",
    },
  };

  export const {
    auth,
    signIn,
    signOut,
    handlers: { GET, POST },
  } = NextAuth(authConfig);
  ```

  - `session.user.guestId = guest?.id;`  
    We added the `Guest Id` to the `session`

- 🚀 And so we have access to this `session.user.guestId` in our `Server Action`  
  So `.eq("id", session.user.guestId)`  
   Otherwise we had to get the guest Manually right here in this `Server Action` .

```ts
"use server";

import { auth, signIn, signOut } from "./auth";

// type formDataProps = {
//   fullName: string;
//   email: string;
//   nationalId: string;
//   nationality: string;
// };

// ❌ Wrong type
// export async function updateGuest({ formData : formDataProps }) {}

// ✅
export async function updateGuest(formData: FormData) {
  const session = await auth();

  if (!session?.user?.email) {
    throw new Error("You must be logged in");
  }

  const nationalIdValue = formData.get("nationalId");
  const nationalityValue = formData.get("nationality");

  if (typeof nationalIdValue !== "string") {
    throw new Error("Invalid national ID");
  }

  const nationalIdRegex = /^[a-zA-Z0-9]{6,12}$/;

  if (!nationalIdRegex.test(nationalIdValue)) {
    throw new Error("National ID must be 6-12 alphanumeric characters");
  }

  if (typeof nationalityValue !== "string") {
    throw new Error("Invalid nationality");
  }

  const [nationality, countryFlag] = nationalityValue.split("|");

  if (!nationality || !countryFlag) {
    throw new Error("Invalid nationality format");
  }

  const updateData = {
    nationality,
    countryFlag,
    nationalIdValue,
  };

  // console.log(updateData);

  const { data, error } = await supabase
    .from("guests")
    .update(updateData)
    .eq("id", session.user.guestId);
  // .select();
  // .single();
  // We don't even need to return that ( .single(),.select()) ↑

  if (error) {
    // 💀 Don't log anything in the console might be dangerous ↓
    // console.error(error);

    throw new Error("Guest could not be updated");
  }

  // Example: you likely want something like this
  // await updateGuestInDB(session.user.email, updateData);
}

export async function signInAction() {
  await signIn("google", { redirectTo: "/account" });
}

export async function signOutAction() {
  await signOut({ redirectTo: "/" });
}
```

All we need is to `Update` it whenever the id is equal to the Guest id

![alt text](image-40.png)  
Here we don't have nationalId, nationality and ...

Let's do that  
![alt text](image-41.png)

![alt text](image-42.png)

🛠

```ts
// const updateData = {
//   nationality,
//   countryFlag,
//   nationalIdValue,
// };
// 🛠 Bug fixed
const updateData = {
  nationality,
  countryFlag,
  nationalId: nationalIdValue,
};
```

- 🛠 Supabase updates columns based on object keys, so you should do this

![alt text](image-43.png)

![alt text](image-44.png)

![alt text](image-45.png)

🥂✅ It works, These are now stored in the Database, and if we hard `Re-load` this page → `http://localhost:3000/account/profile`  
`All Data will be fetched` from the Supbabase API and should be then Pre-filled right into this form

🥂✅

![alt text](image-46.png)

🥂✅ `Updating` is also work but again we don't have any `visual feedback`,  
We're gonna take care of that a bit later .  
For now we're making shure that the logic works .

| Column      | Value                                                    |
| ----------- | -------------------------------------------------------- |
| nationality | Albania                                                  |
| nationalId  | 321321321                                                |
| countryFlag | [https://flagcdn.com/al.svg](https://flagcdn.com/al.svg) |

🔑 : as we might Notice the country flag stays the same when we change the `<SelectCountry>` option  
![alt text](image-47.png)

And as we move around the page, then it will say the Privous country again and the nationalId number  
that we had before .  
A bit strange right ❔  
💡 :  
🟥 The `Browser Cache` or also called the `Router Cache`, What happens is that the previous Country name  
Was stored in the `Browser Cache`, and so as we move around in application and then return to htis Route again → `account`/`profile`  
Then the Route still display that old Data ( `uless the 30 sec` have passed ) .  
🧠 :  
`30 sec` is the time that `Browser Cache` `stores Dynamic` pages or `the Data of the Dynamic Routes` .

🔑 But with `hard Re-loading` we get the updated Data

🔑 ( Myself ) : i haven't that problem i guess in Newer Next.js that gets a bit better .

Let's fix that in next lecture .
