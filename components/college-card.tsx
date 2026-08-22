import Image from "next/image";
import Link from "next/link";
import { Building2, IndianRupee, MapPin, Star, TrendingUp } from "lucide-react";
import type { CollegeListItem } from "@/lib/colleges";
import { formatFees, formatPackage } from "@/lib/colleges";
import { CompareCheckbox } from "@/components/compare-checkbox";

type CollegeCardProps = {
  college: CollegeListItem;
};

export function CollegeCard({ college }: CollegeCardProps) {
  return (
    <article className="group relative overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent-primary)] hover:bg-[var(--bg-surface-raised)]">
      <div className="absolute right-3 top-3 z-10">
        <CompareCheckbox collegeId={college.id} collegeName={college.name} />
      </div>
      <Link
        href={`/college/${college.id}/${college.slug}`}
        className="grid h-full grid-cols-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-(--accent-primary) sm:grid-cols-[180px_1fr] lg:grid-cols-1">
        <div className="relative min-h-44 overflow-hidden bg-[var(--bg-surface-raised)] sm:min-h-full lg:min-h-44">
          {college.imageUrl ? (
            <Image
              src={college.imageUrl}
              alt={`${college.name} campus`}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 180px, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full min-h-44 items-center justify-center text-[var(--text-muted)]">
              <Building2 aria-hidden="true" className="h-10 w-10" />
            </div>
          )}
          <div className="absolute left-3 top-3 rounded-md bg-[color-mix(in_srgb,var(--bg-base)_86%,transparent)] px-2.5 py-1 text-xs font-semibold uppercase tracking-normal text-[var(--accent-primary)]">
            {college.type}
          </div>
        </div>

        <div className="flex flex-col gap-4 p-5">
          <div className="space-y-2">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-lg font-semibold leading-6 text-[var(--text-primary)]">
                {college.name}
              </h3>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[color-mix(in_srgb,var(--accent-primary)_18%,transparent)] px-2 py-1 text-sm font-semibold text-[var(--accent-primary)]">
                <Star aria-hidden="true" className="h-4 w-4 fill-current" />
                {college.rating.toFixed(1)}
              </span>
            </div>
            <p className="flex items-center gap-2 text-sm text-[var(--text-secondary)]">
              <MapPin
                aria-hidden="true"
                className="h-4 w-4 text-[var(--accent-secondary)]"
              />
              {college.location}
            </p>
            <p className="line-clamp-2 text-sm leading-6 text-[var(--text-muted)]">
              {college.description}
            </p>
          </div>

          <dl className="grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-md border border-[var(--border-default)] bg-[var(--bg-base)] p-3">
              <dt className="flex items-center gap-1.5 text-[var(--text-muted)]">
                <IndianRupee aria-hidden="true" className="h-3 w-3" />
                Fees
              </dt>
              <dd className="mt-1 font-semibold text-[var(--text-primary)]">
                {formatFees(college.fees)}
              </dd>
            </div>
            <div className="rounded-md border border-[var(--border-default)] bg-[var(--bg-base)] p-3">
              <dt className="flex items-center gap-1.5 text-[var(--text-muted)]">
                <TrendingUp aria-hidden="true" className="h-3 w-3" />
                Avg pkg
              </dt>
              <dd className="mt-1 font-semibold text-[var(--text-primary)]">
                {college.placement
                  ? formatPackage(college.placement.avgPackage)
                  : "Not listed"}
              </dd>
            </div>
          </dl>

          <p className="text-xs text-[var(--text-muted)]">
            {college.reviewCount.toLocaleString("en-IN")} student reviews
            {college.established ? ` · Est. ${college.established}` : ""}
          </p>
        </div>
      </Link>
    </article>
  );
}

export function CollegeCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)]">
      <div className="h-44 animate-pulse bg-[var(--bg-surface-raised)]" />
      <div className="space-y-4 p-5">
        <div className="h-5 w-3/4 animate-pulse rounded bg-[var(--bg-surface-raised)]" />
        <div className="h-4 w-1/2 animate-pulse rounded bg-[var(--bg-surface-raised)]" />
        <div className="h-12 animate-pulse rounded bg-[var(--bg-surface-raised)]" />
        <div className="grid grid-cols-2 gap-3">
          <div className="h-16 animate-pulse rounded bg-[var(--bg-surface-raised)]" />
          <div className="h-16 animate-pulse rounded bg-[var(--bg-surface-raised)]" />
        </div>
      </div>
    </div>
  );
}
