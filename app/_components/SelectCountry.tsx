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
          {c.name}
        </option>
      ))}
    </select>
  );
}

export default SelectCountry;
