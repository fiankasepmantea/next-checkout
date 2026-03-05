'use client';

import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Global error:', error);
  }, [error]);

  return (
    <div className="container py-5 text-center">
      <h2 className="text-danger mb-3">Something went wrong!</h2>
      <p className="lead mb-4">We couldn't process your request.</p>
      <button
        className="btn btn-outline-primary"
        onClick={() => reset()}
      >
        Try again
      </button>
    </div>
  );
}