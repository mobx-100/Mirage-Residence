'use client';

import React from 'react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-[#F2F6FA] px-6 text-center text-[#0C1625] font-sans">
        <p className="text-[11px] font-mono tracking-[0.3em] uppercase text-[#2E6495] mb-3">
          Mirage Residences
        </p>
        <h1 className="font-serif text-4xl font-light mb-3">Application Error</h1>
        <p className="max-w-md text-sm text-[#22354D] mb-8">
          {error.message || 'Please reload to restore the 3D showcase.'}
        </p>
        <button
          type="button"
          onClick={() => reset()}
          className="bg-[#0C1625] px-6 py-3 text-xs font-medium tracking-[0.22em] uppercase text-[#F8FAFD]"
        >
          Try Again
        </button>
      </body>
    </html>
  );
}
