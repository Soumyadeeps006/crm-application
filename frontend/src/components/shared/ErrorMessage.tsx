import { AlertCircle } from "lucide-react";
import { Button } from "../ui/button";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  fullScreen?: boolean;
}

export const ErrorMessage = ({
  message,
  onRetry,
  fullScreen = false,
}: ErrorMessageProps) => {
  const content = (
    <div className="flex flex-col items-center justify-center gap-3 text-center">
      <div className="rounded-full bg-red-100 p-3">
        <AlertCircle className="h-8 w-8 text-red-600" />
      </div>
      <div className="space-y-2">
        <p className="text-lg font-semibold text-gray-900">
          Something went wrong
        </p>
        <p className="text-sm text-gray-600">{message}</p>
      </div>
      {onRetry && (
        <Button onClick={onRetry} variant="outline">
          Try Again
        </Button>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
        {content}
      </div>
    );
  }

  return <div className="flex items-center justify-center p-8">{content}</div>;
};
