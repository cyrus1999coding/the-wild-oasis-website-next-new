import type { JSX } from "react";

import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";

// The name of this Component doesn't matter ( but it's Canvention )
export default function Loading(): JSX.Element {
  return (
    
    <Box className="flex flex-col items-center justify-center gap-2">
      <CircularProgress />
      <Typography className="text-primary-200" variant="body1">
        Loading cabin data ...
      </Typography>
    </Box>
  );
}
