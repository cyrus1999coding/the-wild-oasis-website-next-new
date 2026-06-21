# Displaying a Loading Indicator The useFormStatus Hook

Let's add a `Loading Indicator` to let the User know that the `form` is currently submitting .

How can we let this form ( <UpdateProfileForm /> ) know that the action we passed there ( `action={updateGuest} `)
Is doing some work ❔ That is perfomring some `A-synchronous action` ❔

🧠 `<UpdateProfileForm />` :

```tsx
"use client";

import type { Guest } from "@/types";
// import SelectCountry from "@/app/_components/SelectCountry";
import { useState } from "react";

import { ReactNode } from "react";
import { updateGuest } from "../_lib/actions";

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
      action={updateGuest}
      className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col"
    >
      <div className="space-y-2">
        <label>Full name</label>
        <input
          disabled
          defaultValue={fullName}
          name="fullName"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <label>Email address</label>
        <input
          defaultValue={email}
          name="email"
          disabled
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="nationality">Where are you from?</label>

          <img
            src={countryFlag}
            alt={`${nationality} flag`}
            className="h-5 rounded-sm"
          />
        </div>

        {/* <div className="flex items-center gap-2">
          <label htmlFor="nationality">Where are you from?</label>
          <span className="text-2xl">{countryFlag}</span>
        </div> */}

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

It's not so straghtforward, and in order to this this React gave us a new `Hook`,  
And actually this new Hook is part of ReactDOM and not just React 🔑`useFormStatus`

What is strange about this `useFormStatus` Hook is that
🔑✅ It must be used in a Component that's rendered inside a form  
⛔ Not inside a Component that contains a form

this `<UpdateProfileForm />` Component contains a `<form>`, so in `<UpdateProfileForm />`  
⛔ We can't use that Hook, in this situation this Hook wouldn't know about the status of the `<form>` whether :  
• that is currrently submitting  
• Or doing some `A-Synchronous` work or not  
✅ Instead what we need to do is to place this `useFormStatus` Hook, inside the Component  
that is rendered inside the `<form>` .  
Sinsice the elemenet that we want to display the form status is a button let's create a new button for calling this `useFormStatus` Hook .

```tsx
"use client";

import type { Guest } from "@/types";
// import SelectCountry from "@/app/_components/SelectCountry";
import { useState } from "react";

import { ReactNode } from "react";
import { updateGuest } from "../_lib/actions";
import { useFormStatus } from "react-dom";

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
      action={updateGuest}
      className="bg-primary-900 py-8 px-12 text-lg flex gap-6 flex-col"
    >
      <div className="space-y-2">
        <label>Full name</label>
        <input
          disabled
          defaultValue={fullName}
          name="fullName"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <label>Email address</label>
        <input
          defaultValue={email}
          name="email"
          disabled
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm disabled:cursor-not-allowed disabled:bg-gray-600 disabled:text-gray-400"
        />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <label htmlFor="nationality">Where are you from?</label>

          <img
            src={countryFlag}
            alt={`${nationality} flag`}
            className="h-5 rounded-sm"
          />
        </div>

        {/* <div className="flex items-center gap-2">
          <label htmlFor="nationality">Where are you from?</label>
          <span className="text-2xl">{countryFlag}</span>
        </div> */}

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
        <Button /> 🟩
      </div>
    </form>
  );
}

function Button() {
  const { pending, action, data, method } = useFormStatus();

  return (
    <button
      className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"
      disabled={pending}
    >
      {pending ? "Update profile" : "Update Profile"}
    </button>
  );
}

export default UpdateProfileForm;
```

- Now this `Button` is indeed rendered inside by the `<form >`
- So it is inside this component that we can use the `useFormStatus Hook`
- It retuns us multiple values inside an Object which we can destructure :

  ```tsx
  function Button() {
    const { pending, action, data, method } = useFormStatus();

    return (
      <button
        className="bg-accent-500 px-8 py-4 text-primary-800 font-semibold hover:bg-accent-600 transition-all disabled:cursor-not-allowed disabled:bg-gray-500 disabled:text-gray-300"
        disabled={pending}
      >
        {pending ? "Update profile" : "Update Profile"}
      </button>
    );
  }
  ```

  - `pending` : Means some A-synchronous work is being done .
  - `data` : Getting access to the formData .
  - `pending` is true when the Server Action doing it's work in this case

🥂✅ So this is basically how we get the information about whether a form is currently  
submitting or not .  
( So if Server Action doing it's work or not )

🔑 Another thing is since this is the React Hook ( or ReactDom Hook ) this Button  
Needs to be a `Client Component` .
