import { CollegeCardSkeleton } from "@/components/college-card";

export default function CollegesLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 space-y-3">
        <div className="h-4 w-36 animate-pulse rounded bg-[var(--bg-surface-raised)]" />
        <div className="h-10 w-full max-w-md animate-pulse rounded bg-[var(--bg-surface-raised)]" />
        <div className="h-12 w-full animate-pulse rounded-lg bg-[var(--bg-surface)]" />
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <CollegeCardSkeleton key={index} />
        ))}
      </div>
    </div>
  );
}
