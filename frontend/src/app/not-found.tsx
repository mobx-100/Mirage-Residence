import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-porcelain-100 px-6 text-center text-navy-900">
      <p className="text-[11px] font-mono tracking-[0.3em] uppercase text-azure-500 mb-3">
        404 · Mirage Residences
      </p>
      <h1 className="font-serif text-4xl md:text-5xl font-light mb-4">Page Not Found</h1>
      <p className="max-w-md text-sm text-navy-700 mb-8">
        Return to the Mirage Residences 3D architectural experience to explore available homes.
      </p>
      <Link
        href="/"
        className="bg-navy-900 px-6 py-3 text-xs font-medium tracking-[0.22em] uppercase text-porcelain-50 hover:bg-azure-500 transition-colors"
      >
        Return to Mirage Residences
      </Link>
    </div>
  );
}
