"use client";

import { useState } from "react";
import Button from "@mui/material/Button";

// import { User } from "@/types/index";
import { User } from "@/types";

// Option 1: Use a type alias
// If the props are just an array of users:
// type CounterProps = User[];

// Option 2: Use an interface for component props (more common)
type CounterProps = {
  users: User[];
};

export default function Counter({ users }: CounterProps) {
  const [count, setCount] = useState(0);

  console.log(users);
  // Now will get's reached to the Client and logged on the Client

  return (
    <div>
      {/* 🔑 On the Initial Render We'll have that value */}
      <p>There are {users.length} users</p>
      <Button
        onClick={() => setCount((c) => c + 1)}
        variant="contained"
        color="primary"
        size="small"
      >
        {count}
      </Button>
    </div>
  );
}
