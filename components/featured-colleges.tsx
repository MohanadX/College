import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CollegeListResponse } from "@/lib/colleges";
import { CollegeCard } from "@/components/college-card";
import { CollegeCardSkeleton } from "@/components/college-card";

type FeaturedCollegesProps = {
  colleges: CollegeListResponse["data"];
};

export function FeaturedColleges({ colleges }: FeaturedCollegesProps) {
  return (
    <section className="border-t border-[var(--border-default)] bg-[var(--bg-base)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-normal text-[var(--accent-primary)]">
              Featured colleges
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-normal text-[var(--text-primary)]">
              High-signal options to start with
            </h2>
          </div>
          <Link
            href="/colleges"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-primary)] transition-colors hover:text-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
          >
            View all colleges
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {colleges.map((college) => (
            <CollegeCard key={college.id} college={college} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedCollegesSkeleton() {
  return (
    <section className="border-t border-[var(--border-default)] bg-[var(--bg-base)] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-3">
            <div className="h-4 w-36 animate-pulse rounded bg-[var(--bg-surface-raised)]" />
            <div className="h-9 w-72 animate-pulse rounded bg-[var(--bg-surface-raised)]" />
          </div>
          <div className="h-5 w-28 animate-pulse rounded bg-[var(--bg-surface-raised)]" />
        </div>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <CollegeCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
