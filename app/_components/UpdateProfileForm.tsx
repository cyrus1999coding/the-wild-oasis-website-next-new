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
        <Button />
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
