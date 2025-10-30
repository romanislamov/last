'use client';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function LoadingSpinner({ size = 'md', className = '' }: LoadingSpinnerProps) {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8',
    lg: 'h-12 w-12'
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`${sizeClasses[size]} animate-spin rounded-full border-2 border-gray-300 border-t-sky-400`}
        role="status"
        aria-label="Loading"
      >
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
}

export function GameCardSkeleton() {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 animate-pulse">
      <div className="relative aspect-[4/5] w-full bg-gray-700" />
      <div className="absolute inset-x-0 bottom-0 p-3 sm:p-4">
        <div className="h-5 bg-gray-600 rounded mb-2" />
        <div className="h-3 bg-gray-600 rounded w-20" />
      </div>
    </div>
  );
}

export function GameGridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <GameCardSkeleton key={i} />
      ))}
    </div>
  );
}
