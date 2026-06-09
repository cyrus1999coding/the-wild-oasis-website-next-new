// import { User } from "./types";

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
  // const data: User[] = res.json();
  const data: User[] = await res.json();
  // const data = (await res.json()) as User[];

  console.log(data);

  return (
    <div>
      <h1>Cabins page</h1>
      {data.map((user) => (
        <li key={user.id}>{user.name}</li>
      ))}
    </div>
  );
}
