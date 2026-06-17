# Advanced Server Components in Client Components

`Rendering Server Components` in `Client Components` ( more advanced ) .  
Going to the Guest Area → localhost:3000/account/`profile`  
![alt text](image-2.png)  
Here we have this selector which has all the countries in the world  
Which coming from ↓  
`📂account → 📂profile → 📄page.tsx`

`@/app/_component/SelectContries` :

```ts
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

  const flag =
    countries.find((country) => country.name === defaultCountry)?.flag ?? "";

  return (
    <select
      name={name}
      id={id}
      defaultValue={`${defaultCountry}%${flag}`}
      className={className}
    >
      <option value="">Select country...</option>

      {countries.map((c) => (
        <option key={c.name} value={`${c.name}%${c.flag}`}>
          {c.name}
        </option>
      ))}
    </select>
  );
}

export default SelectCountry;

```

- which in itself does a `fetch Request` → `getCountries()`

  ```ts
  export async function getCountries() {
    const res = await fetch(
      "https://api.restcountries.com/countries/v5?limit=1",
      {
        headers: {
          Authorization: `Bearer ${process.env.RAPID_API_TOKEN}`,
        },
      },
    );

    const data = await res.json();

    if (!Array.isArray(data)) {
      console.error("API error response:", data);
      return [];
    }

    console.log(data);

    return data.map((country) => ({
      name: country.names?.common ?? "",
      flag: country.flag?.url_png ?? "",
    }));
  }
  ```

  - ⛔ Teacher API, was dupricated i Updated it but still not working as expected .

but what if for some reason the `form` which we use in the `PAGE: profile` needs some  
`State` ❔  
and so what we gonna do now is to take this `form` and place into a `Client Component` .

`UpdateProfileForm` :

```tsx
"use client";

import SelectCountry from "@/app/_components/SelectCountry";
import { useState } from "react";

function UpdateProfileForm() {
  const [count, setCount] = useState();

  // CHANGE
  const countryFlag = "pt.jpg";
  const nationality = "portugal";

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
        <img src={countryFlag} alt="Country flag" className="h-5 rounded-sm" />
      </div>

      {/* This SelectCountry is Server Component */}
      {/* ✅ It's Ok because it's also this page is also Server Component  */}
      <SelectCountry
        name="nationality"
        id="nationality"
        className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
        defaultCountry={nationality}
      />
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
  </form>;
}

export default UpdateProfileForm;
```

`PAGE: profile` :

```tsx
// import SelectCountry from "@/app/_components/SelectCountry";
// import SelectCountry from "@/app/_components/SelectCountry";
import UpdateProfileForm from "@/app/_components/UpdateProfileForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Update Profile",
};

export default function Page() {
  return (
    <div>
      <h2 className="font-semibold text-2xl text-accent-400 mb-4">
        Update your guest profile
      </h2>
      <p className="text-lg mb-8 text-primary-200">
        Providing the following information will make your check-in process
        faster and smoother. See you soon!
      </p>
      <UpdateProfileForm /> ❌ ( Typescript Error )
    </div>
  );
}
```

- ✅ Before when this `form` was used inside the `PAGE: profile` that was ok because `SelectCountry` was rendering inside the `another Server Component`
- But know we are on a Client Component which is Rendering a Server Component ↓
  - ❌ Typescript Error : 'UpdateProfileForm' cannot be used as a JSX component.
    Its type '() => void' is not a valid JSX element type.
    Type '() => void' is not assignable to type '(props: any) => ReactNode | Promise<ReactNode>'.
    Type 'void' is not assignable to type 'ReactNode | Promise<ReactNode>'.
  - ❌ Also on the screen we get Something went wrong! supabaseKey is required.
  - ❌ The Problem is our code is attempting to run the `CreateCLient` on `Client` ( Browser )

    ```js
    4 | //   process.env.SUPABASE_SERVICE_ROLE_KEY,
    5 | // );
    > 6 | export const supabase = createClient(
        |                                     ^
      7 |   process.env.NEXT_PUBLIC_SUPABASE_URL,
      8 |   process.env.SUPABASE_SECRET_KEY, ❌
      9 | );
    ```

    And there there Environment variable is `not avaialble` .  
    So it's trying to run this on the `Client` because we're now importing a `Server Component` (UpdateProfileForm attempting to import and use the SelectContries (`Server Component`) ) inside  
    A `Client Component` (UpdateProfileForm) .

    `<SelecCountries>` : 🔑`use server` Directive → is for `Server Actions`, But we didn't tell React that this SelectContries is a `Server Component` .  
    But since it's now below the `Sevrer-Client Boundary` it's `now become a Client Component`

So how do we fix this ❔  
💡 :  
🧠 Remember the only way which we can Redner a Server Component in the Client Component is  
`By passing it as a Prop`

`Page: prpfile` :

```tsx
// import SelectCountry from "@/app/_components/SelectCountry";
// import SelectCountry from "@/app/_components/SelectCountry";
import SelectCountry from "@/app/_components/SelectCountry";
import UpdateProfileForm from "@/app/_components/UpdateProfileForm";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Update Profile",
};

export default function Page() {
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

- ✅ This is work now because now we're importing a `Server Component` Inside `Another Server Component`
- `<SelectCountry>` will already run and create a Compoennt Instance, And only in that instance this already Executed Component  
  Is then being passed into the Client Component (`<UpdateProfileForm>`), and that's no problem at all ✅
- ✅ Again this works because all the work in here :
  ```tsx
  <UpdateProfileForm>
    <SelectCountry
      name="nationality"
      id="nationality"
      className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
      defaultCountry={nationality}
    />
  </UpdateProfileForm>
  ```

  - has already happened, `Data Fetching` has happened on the `Server`
  - All the `jsx` has run Basically it has become a `React ELement`, And so then that `React ELement`  
    is whats gonna be passed into the `Client Component`
  - 🔑 Myself → CAN SEE THE `<SelectCountry>` in the Component Tree ( DevTool React ) which is renederd on a `Server` .
