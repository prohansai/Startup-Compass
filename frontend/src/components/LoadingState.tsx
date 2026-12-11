import { Loader2 } from "lucide-react";

export const LoadingState = () => {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center space-y-6 p-6">
      <Loader2 className="h-16 w-16 animate-spin text-primary" />
      <div className="text-center space-y-2">
        <p className="text-xl font-medium text-foreground">Processing...</p>
        <p className="text-muted-foreground max-w-md">
          Our AI agents are building your report. This may take up to 5 minutes.
        </p>
      </div>
    </div>
  );
};
