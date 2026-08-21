"use client";

export default function CollegesError({ reset }: { reset: () => void }) {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <h1 className="text-2xl font-semibold text-[var(--text-primary)]">
        Colleges could not be loaded
      </h1>
      <button
        type="button"
        onClick={reset}
        className="mt-6 h-11 rounded-md bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--bg-base)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]">
        Retry
      </button>
    </div>
  );
}
