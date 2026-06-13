"use client";

import { useEffect } from "react";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import RefreshIcon from "@mui/icons-material/Refresh";
import HomeIcon from "@mui/icons-material/Home";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100dvh",
        bgcolor: "background.default",
        p: 3,
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 6,
          maxWidth: 500,
          width: "100%",
          textAlign: "center",
        }}
      >
        <Typography variant="h4" component="h1" gutterBottom color="error">
          Something went wrong
        </Typography>

        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          {error.message || "An unexpected error occurred."}
        </Typography>

        {error.digest && (
          <Typography
            variant="caption"
            color="text.disabled"
            sx={{ display: "block", mb: 3 }}
          >
            Error ID: {error.digest}
          </Typography>
        )}

        <Box sx={{ display: "flex", gap: 2, justifyContent: "center", flexWrap: "wrap" }}>
          <Button
            variant="contained"
            color="primary"
            onClick={reset}
            startIcon={<RefreshIcon />}
            size="large"
          >
            Try again
          </Button>

          <Button
            variant="outlined"
            component={Link}
            href="/"
            startIcon={<HomeIcon />}
            size="large"
          >
            Go to Home
          </Button>
        </Box>
      </Paper>
    </Box>
  );
}