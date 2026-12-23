"use client";

import { ErrorState } from "@/components/ErrorState";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <ErrorState
      title="Something went wrong!"
      description="An unexpected error occurred. Please try again."
      onRetry={reset}
    />
  );
}
