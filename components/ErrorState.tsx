import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

type ErrorStateProps = {
  title?: string;
  description?: string;
  onRetry?: () => void;
  retryLabel?: string;
  className?: string;
};

export function ErrorState({
  title = "Something went wrong!",
  description = "We couldn't complete your request. Please try again.",
  onRetry,
  retryLabel = "Try again",
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={`flex min-h-60 flex-col items-center justify-center gap-4 rounded-lg p-6 text-center ${className ?? ""}`}
    >
      <div className="flex size-14 items-center justify-center rounded-full bg-destructive/10">
        <AlertCircle className="size-7 text-destructive" aria-hidden="true" />
      </div>

      <div className="space-y-2">
        <h2 className="text-lg font-semibold">{title}</h2>

        <p className="max-w-md text-sm text-muted-foreground">{description}</p>
      </div>

      {onRetry && (
        <Button onClick={onRetry} variant="outline">
          <RefreshCw className="mr-2 size-4" />
          {retryLabel}
        </Button>
      )}
    </div>
  );
}
