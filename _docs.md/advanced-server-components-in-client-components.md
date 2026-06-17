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