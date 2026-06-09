// import { User } from "./types";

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
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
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
