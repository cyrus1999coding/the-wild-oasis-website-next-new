"use client";

import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import { useFormStatus } from "react-dom";

export default function GptSignInButtonUI() {
  const { pending } = useFormStatus();

  return (
    <Button
      type="submit"
      variant="outlined"
      disabled={pending}
      sx={{
        color: "white",
        borderColor: "white",
        "&.Mui-disabled": {
          color: "white",
          opacity: 0.7,
        },
      }}
      startIcon={
        pending ? (
          <CircularProgress size={18} sx={{ color: "white" }} />
        ) : (
          <img
            src="https://authjs.dev/img/providers/google.svg"
            alt="Google logo"
            width={24}
            height={24}
          />
        )
      }
    >
      <span style={{ color: "white" }}>
        {pending ? "Signing in..." : "Continue with Google"}
      </span>
    </Button>
  );
}
