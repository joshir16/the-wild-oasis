import { Button } from "@cassini-ui/react";
import type { FallbackProps } from "react-error-boundary";

export default function ErrorFallback({
  error,
  resetErrorBoundary,
}: FallbackProps) {
  const errorMessage =
    error instanceof Error ? error.message : "An unexpected error occurred.";

  return (
    <main className="flex h-screen items-center justify-center bg-(--color-grey-50) p-12">
      <div className="flex-[0_1_60rem] rounded-(--border-radius-md) border border-(--color-grey-100) bg-(--color-grey-0) p-12 text-center">
        <h1 className="mb-4 text-3xl font-semibold text-(--color-grey-700)">
          Something went wrong 🧐
        </h1>

        <p className="mb-8 font-['Sono'] text-(--color-grey-500)">
          {errorMessage}
        </p>

        <Button
          type="button"
          variant="primary"
          size="lg"
          onClick={resetErrorBoundary}
        >
          Try again
        </Button>
      </div>
    </main>
  );
}
