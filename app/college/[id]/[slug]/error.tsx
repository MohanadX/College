"use client";

import Link from "next/link";

export default function CollegeDetailError({
  reset,
}: {
  reset: () => void;
}) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
        College could not be loaded
      </h1>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        The college you are looking for might not exist or there was an error
        loading the data.
      </p>
      <div className="mt-6 flex gap-4">
        <button
          type="button"
          onClick={reset}
          className="h-11 rounded-md bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--bg-base)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]">
          Retry
        </button>
        <Link
          href="/colleges"
          className="h-11 rounded-md border border-[var(--border-default)] px-5 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] flex items-center justify-center">
          Back to Colleges
        </Link>
      </div>
    </div>
  );
}