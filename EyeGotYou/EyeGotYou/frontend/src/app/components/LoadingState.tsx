import { Loader2 } from 'lucide-react';

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = 'Loading...' }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center p-12" role="status" aria-live="polite">
      <Loader2 size={48} className="text-teal-200 animate-spin mb-4" aria-hidden="true" />
      <p className="text-white">{message}</p>
      <span className="sr-only">Loading content</span>
    </div>
  );
}

export function FullScreenLoading({ message = 'Loading...' }: LoadingStateProps) {
  return (
    <div className="min-h-screen bg-transparent flex items-center justify-center">
      <LoadingState message={message} />
    </div>
  );
}
