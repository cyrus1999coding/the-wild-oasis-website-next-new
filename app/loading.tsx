import type { JSX } from "react";
// Not required 👆

// Gpt for granular loading
// {
/* <Suspense fallback={<CircularProgress />}>
  <CabinsList />
</Suspense> */
// }

//  Global Loader because this one is applied to any page in our application

// This loading works for the Entire Page even if 1 Page have like 20 Components in there
// And only one of them would be fetching Data 🔑 then the Whole Page basically would be replaced by the loading state Initially if we want more granular apprach we would have to use suspence for that .

import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";

// The name of this Component doesn't matter ( but it's Canvention )
export default function Loading(): JSX.Element {
  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        padding: 4,
      }}
    >
      <CircularProgress />
    </Box>
  );
}
