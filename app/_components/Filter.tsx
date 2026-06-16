"use client";

import { ToggleButton, ToggleButtonGroup } from "@mui/material";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function Filter() {
  // useParams() (for route params) → in Client Components

  const router = useRouter();
  // 👉 Gives you navigation control in Next.js App Router
  // You use it to change the URL programmatically
  // Example: router.replace("/cabins?capacity=small")

  const pathname = usePathname();
  // 👉 Gives you the current route path only (NO query params)
  // Example:
  // /cabins?capacity=small → "/cabins"

  const searchParams = useSearchParams();
  // 👉 Gives you access to the query string (URL parameters)
  // Example:
  // /cabins?capacity=small → searchParams.get("capacity") === "small"

  // Read current value from the URL
  // Example: /cabins?capacity=small → "small"
  const activeFilter = searchParams.get("capacity") ?? "all";

  const handleChange = (
    _: React.MouseEvent<HTMLElement>,
    value: string | null,
  ) => {
    // value = the selected toggle button value
    // Example: "small", "medium", "large"
    // OR null if user unselects (ToggleButtonGroup behavior)

    if (!value) return; // prevent setting null into URL

    // Copy existing query params from the URL ( WEB API to manupulate the URL Query Parmeters)
    const params = new URLSearchParams(searchParams);

    // Update only the "capacity" param
    params.set("capacity", value);

    // Navigate to same page but with updated query string
    // replace() → does NOT add a new history entry (better for filters)
    router.replace(`${pathname}?${params.toString()}`, {
      scroll: false, // prevents page from jumping to top
    });
  };

  return (
    <ToggleButtonGroup
      value={activeFilter} // controls which button is selected
      exclusive // only ONE button can be active at a time
      onChange={handleChange} // called whenever user clicks a button
      size="small"
      sx={{
        mb: 4,

        // styles ALL toggle buttons
        "& .MuiToggleButton-root": {
          color: "var(--color-primary-200)",
          borderColor: "var(--color-primary-800)",

          "&:hover": {
            bgcolor: "var(--color-primary-900)",
          },

          // styles ACTIVE (selected) button
          "&.Mui-selected": {
            bgcolor: "var(--color-accent-400)",
            color: "var(--color-primary-950)",

            "&:hover": {
              bgcolor: "var(--color-accent-500)",
            },
          },
        },
      }}
    >
      <ToggleButton value="all">All cabins</ToggleButton>
      <ToggleButton value="small">1—3 Guests</ToggleButton>
      <ToggleButton value="medium">4—7 Guests</ToggleButton>
      <ToggleButton value="large">8+ Guests</ToggleButton>
    </ToggleButtonGroup>
  );
}

export default Filter;
