"use client";

import Button from "@mui/material/Button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="min-h-screen flex  justify-center  dark:bg-gray-900 px-4">
      <div className="max-w-md w-full text-center">
        <h2 className="text-3xl font-bold text-red-600 mb-4">
          Something went wrong!
        </h2>

        <p className="text-lg text-gray-700 dark:text-gray-300 mb-8">
          {error.message || "An unexpected error occurred."}
        </p>

        {error.digest && (
          <p className="text-xs text-gray-500 mb-6">Error ID: {error.digest}</p>
        )}

        <Button
          variant="contained"
          color="warning"
          size="large"
          onClick={reset}
          className="px-8 py-3"
        >
          Try again
        </Button>
      </div>
    </div>
  );
}
