// import { User } from "./types";
// 👇 GPT : myself → making the Rout Dynamic from Static
// export const dynamic = "force-dynamic";

import Counter from "../components/Counter";

// You can also infer the type automatically from your sample object with:
// type User = (typeof users)[number];

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}

export default async function Page() {
  await new Promise((resolve) => setTimeout(resolve, 3000));

  const res = await fetch("https://jsonplaceholder.typicode.com/users");
  // const res = await fetch(
  // "https://jsonplaceholder.typicode.com/users",
  // { cache: "no-store" }
  // );
  const data: User[] = await res.json();

  // Cross Server-Client Bridge with some Data .
  // fetch Data in Server Component and pass it as Prop to CLient Component .

  console.log(data);

  return (
    <div>
      <h1>Cabins page</h1>
      {data.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}

      <Counter users={data} />
    </div>
  );
}
