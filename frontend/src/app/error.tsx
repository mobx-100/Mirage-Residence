'use client';

import React from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-porcelain-100 px-6 text-center text-navy-900">
      <p className="text-[11px] font-mono tracking-[0.3em] uppercase text-azure-500 mb-3">
        Mirage Residences
      </p>
      <h1 className="font-serif text-4xl font-light mb-3">Something Went Wrong</h1>
      <p className="max-w-md text-sm text-navy-700 mb-8">
        {error.message || 'An unexpected rendering issue occurred.'}
      </p>
      <button
        type="button"
        onClick={() => reset()}
        className="bg-navy-900 px-6 py-3 text-xs font-medium tracking-[0.22em] uppercase text-porcelain-50 hover:bg-azure-500 transition-colors"
      >
        Reload Experience
      </button>
    </div>
  );
}
