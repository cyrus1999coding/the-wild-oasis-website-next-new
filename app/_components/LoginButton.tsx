"use client";

import Fab from "@mui/material/Fab";
import GoogleIcon from "@mui/icons-material/Google";
import { authClient } from "@/app/_lib/auth-client";

export default function LoginButton() {
  return (
    <Fab
      variant="extended"
      color="primary"
      onClick={() => authClient.signIn.social({ provider: "google" })}
    >
      <GoogleIcon sx={{ mr: 1 }} />
      Google
    </Fab>
  );
}
