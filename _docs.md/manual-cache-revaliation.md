# Manual cache revalidation

Let's fix problem of `Stale Data` in our UI

![alt text](image-48.png)

Whenever we update the country and then navigation around and comming back,  
Old `Stale Data` will still be shown .

After `30 sec` we'll get fresh Data  
💡 Because whis Data is still in the Route ( `Browser cache` ) and sty there for `30 sec`, which is the duration of the cache for `Dynamic pages` .  
What this means is that we need to `Re-validate the cache`, So we need to clear the cache and then Re-fill it with the fresh Data .

There are `2 types of Re-validation` :

1. Time based Re-validation :  
   Where the cache will Re-validate after certain defined time

2. Manual, on-demand Validation :  
   which we use want to clear the cache and Re-fetch the Data right away  
   So whenever we need it .
   which is what we want here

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
```

After all of this in the end, so after the Data update in the supabase we  
Then want to Re-validate our cache .  
So we want all the Data that belongs to this Route → http://localhost:3000/`account`/`profile`  
to be `Re-validated` no matter what Data it is and where it come from .

For that we can use built-in `revalidatepath` function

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

  // revalidatePath("/account")
  revalidatePath("/account/profile"); 🟩
}
```

- `revalidatePath("/account")` :  
  With this all the Data for all the `Routes` that are below /`account`  
  would be Re-fetched like :  
  • /`account`/`reservations`  
  • /`account`/`profile`  
  So all the Data would be cleared and then Re-fetched .  
  ⛔ : It's a bit to much because it doesn't make sense to also Re-validate the `reservations`  
  ✅ : So we place the entire URL where we are right now "/account/profile"

🥂✅ ( Teacher ) : the code for him works well :  
• The flag changed  
• The Country name changed  
• national id changed

🐛 Not in my case the country name is `still stale `, and only after `Navigating` the app or `hard re-load` it gets fixed
🛠 :  
`PAGE: profile`

```tsx
// import SelectCountry from "@/app/_components/SelectCountry";
// import SelectCountry from "@/app/_components/SelectCountry";
import SelectCountry from "@/app/_components/SelectCountry";
import UpdateProfileForm from "@/app/_components/UpdateProfileForm";
import { auth } from "@/app/_lib/auth";
import { getGuest } from "@/app/_lib/data-service";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Update Profile",
};

export default async function Page() {
  const session = await auth();
  // const guest = await getGuest(session?.user.email);
  const guest = await getGuest(session?.user.email);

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

      <UpdateProfileForm guest={guest}>
        <SelectCountry
          key={guest?.nationality} 🟩
          name="nationality"
          id="nationality"
          className="px-5 py-3 bg-primary-200 text-primary-800 w-full shadow-sm rounded-sm"
          defaultCountry={guest?.nationality}
        />
      </UpdateProfileForm>
    </div>
  );
}

```

with giving the `key={guest?.nationality}` it gets fixed ✅

🥂✅ : So every thing now get immedately Re-rendered .

🔑 This is why its so important to `Re-validate the cache` many times as we have  
`Server Actions` at least if the Data that has been Updated should afterwards be visible on the screen .