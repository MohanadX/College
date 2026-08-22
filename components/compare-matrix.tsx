"use client";

import Link from "next/link";
import { AlertCircle, ArrowLeft, RefreshCw, Trash2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import {
  fetchCollegesByIds,
  formatFees,
  formatPackage,
  type CollegeListItem,
  CollegeListResponse,
} from "@/lib/colleges";
import { useCompareList } from "@/hooks/useCompareList";

type MetricRow = {
  label: string;
  value: (college: CollegeListItem) => string;
};

const metrics: MetricRow[] = [
  { label: "Location", value: (college) => college.location },
  { label: "Type", value: (college) => college.type },
  { label: "Annual fees", value: (college) => formatFees(college.fees) },
  { label: "Rating", value: (college) => `${college.rating.toFixed(1)} / 5` },
  {
    label: "Placement rate",
    value: (college) =>
      college.placement
        ? `${college.placement.placementRate.toFixed(0)}%`
        : "Not listed",
  },
  {
    label: "Average package",
    value: (college) =>
      college.placement
        ? formatPackage(college.placement.avgPackage)
        : "Not listed",
  },
  {
    label: "Student reviews",
    value: (college) => college.reviewCount.toLocaleString("en-IN"),
  },
  {
    label: "Established",
    value: (college) => college.established?.toString() ?? "Not listed",
  },
];

export function CompareMatrix() {
  const { selectedIds, clearAll } = useCompareList();
  const canCompare = selectedIds.length >= 2;

  const query = useQuery({
    queryKey: ["compare-colleges", selectedIds],
    queryFn: ({ signal }) => fetchCollegesByIds(selectedIds, signal),
    enabled: canCompare,
    staleTime: 10 * 60 * 1000,
  });

  const comparisonResponse = query.data as CollegeListResponse | undefined;
  const colleges =
    comparisonResponse?.data
      .filter((college) => selectedIds.includes(college.id))
      .sort(
        (left, right) =>
          selectedIds.indexOf(left.id) - selectedIds.indexOf(right.id),
      ) ?? [];
  const hasValidSelection = colleges.length >= 2;

  if (query.isLoading) {
    return (
      <CompareMatrixSkeleton columnCount={Math.max(selectedIds.length, 2)} />
    );
  }

  if (query.isError && !query.data) {
    return (
      <CompareRetrievalError
        isRetrying={query.isFetching}
        onRetry={() => void query.refetch()}
      />
    );
  }

  if (!canCompare || !hasValidSelection) {
    return <CompareInvalidSelection onClearAll={clearAll} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-normal text-[var(--accent-primary)]">
            College comparison
          </p>
          <h1 className="mt-2 text-3xl font-semibold tracking-normal text-[var(--text-primary)] sm:text-4xl">
            Compare selected colleges
          </h1>
        </div>
        <button
          type="button"
          onClick={clearAll}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[var(--border-default)] px-4 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--state-error)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]">
          <Trash2 aria-hidden="true" className="h-4 w-4" />
          Clear comparison
        </button>
      </div>

      {query.isError ? (
        <CompareRefetchError
          isRetrying={query.isFetching}
          onRetry={() => void query.refetch()}
        />
      ) : null}

      <div className="overflow-x-auto rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)]">
        <div
          className="min-w-[720px] divide-y divide-[var(--border-default)]"
          style={{
            gridTemplateColumns: `180px repeat(${colleges.length}, minmax(180px, 1fr))`,
          }}>
          <div
            className="grid"
            style={{
              gridTemplateColumns: `180px repeat(${colleges.length}, minmax(180px, 1fr))`,
            }}>
            <div className="border-r border-[var(--border-default)] p-4 text-sm font-semibold text-[var(--text-muted)]">
              Metric
            </div>
            {colleges.map((college) => (
              <div
                key={college.id}
                className="border-r border-[var(--border-default)] p-4 last:border-r-0">
                <h2 className="text-base font-semibold leading-6 text-[var(--text-primary)]">
                  {college.name}
                </h2>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {college.city}, {college.state}
                </p>
              </div>
            ))}
          </div>

          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="grid"
              style={{
                gridTemplateColumns: `180px repeat(${colleges.length}, minmax(180px, 1fr))`,
              }}>
              <div className="border-r border-[var(--border-default)] p-4 text-sm font-semibold text-[var(--text-secondary)]">
                {metric.label}
              </div>
              {colleges.map((college) => (
                <div
                  key={college.id}
                  className="border-r border-[var(--border-default)] p-4 text-sm text-[var(--text-primary)] last:border-r-0">
                  {metric.value(college)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CompareMatrixSkeleton({ columnCount }: { columnCount: number }) {
  const columns = Array.from({ length: columnCount });
  const rows = Array.from({ length: metrics.length });
  const gridTemplateColumns = `180px repeat(${columnCount}, minmax(180px, 1fr))`;

  return (
    <div className="space-y-6" aria-label="Loading comparison">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="space-y-3">
          <div className="h-4 w-36 animate-pulse rounded bg-[var(--border-default)]" />
          <div className="h-10 w-72 max-w-full animate-pulse rounded bg-[var(--border-default)]" />
        </div>
        <div className="h-10 w-40 animate-pulse rounded-md border border-[var(--border-default)] bg-[var(--bg-surface)]" />
      </div>

      <div className="overflow-x-auto rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)]">
        <div className="min-w-[720px] divide-y divide-[var(--border-default)]">
          <div className="grid" style={{ gridTemplateColumns }}>
            <div className="border-r border-[var(--border-default)] p-4">
              <div className="h-4 w-16 animate-pulse rounded bg-[var(--border-default)]" />
            </div>
            {columns.map((_, index) => (
              <div
                key={index}
                className="space-y-3 border-r border-[var(--border-default)] p-4 last:border-r-0">
                <div className="h-5 w-4/5 animate-pulse rounded bg-[var(--border-default)]" />
                <div className="h-4 w-2/3 animate-pulse rounded bg-[var(--border-default)]" />
              </div>
            ))}
          </div>

          {rows.map((_, rowIndex) => (
            <div
              key={rowIndex}
              className="grid"
              style={{ gridTemplateColumns }}>
              <div className="border-r border-[var(--border-default)] p-4">
                <div className="h-4 w-28 animate-pulse rounded bg-[var(--border-default)]" />
              </div>
              {columns.map((_, columnIndex) => (
                <div
                  key={columnIndex}
                  className="border-r border-[var(--border-default)] p-4 last:border-r-0">
                  <div className="h-4 w-24 animate-pulse rounded bg-[var(--border-default)]" />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CompareRefetchError({
  isRetrying,
  onRetry,
}: {
  isRetrying: boolean;
  onRetry: () => void;
}) {
  return (
    <div className="rounded-lg border border-[var(--state-error)] bg-[color-mix(in_srgb,var(--state-error)_10%,transparent)] p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-3">
          <AlertCircle
            aria-hidden="true"
            className="mt-0.5 h-5 w-5 shrink-0 text-[var(--state-error)]"
          />
          <div>
            <p className="text-sm font-semibold text-[var(--text-primary)]">
              Could not refresh comparison details
            </p>
            <p className="mt-1 text-sm leading-6 text-[var(--text-secondary)]">
              Showing the last loaded comparison. Retry to check for updated
              details.
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onRetry}
          disabled={isRetrying}
          className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-md border border-[var(--border-default)] px-4 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--state-error)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] disabled:cursor-not-allowed disabled:opacity-70">
          <RefreshCw
            aria-hidden="true"
            className={`h-4 w-4 ${isRetrying ? "animate-spin" : ""}`}
          />
          {isRetrying ? "Retrying" : "Retry"}
        </button>
      </div>
    </div>
  );
}

function CompareRetrievalError({
  isRetrying,
  onRetry,
}: {
  isRetrying: boolean;
  onRetry: () => void;
}) {
  return (
    <div className="mx-auto max-w-2xl rounded-lg border border-[var(--state-error)] bg-[color-mix(in_srgb,var(--state-error)_12%,transparent)] p-6">
      <div className="flex gap-3">
        <AlertCircle
          aria-hidden="true"
          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--state-error)]"
        />
        <div>
          <h1 className="text-lg font-semibold text-[var(--text-primary)]">
            Could not load comparison details
          </h1>
          <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
            The selected colleges could not be retrieved. Retry the request to
            load the comparison table again.
          </p>
          <button
            type="button"
            onClick={onRetry}
            disabled={isRetrying}
            className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 text-sm font-semibold text-[var(--bg-base)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] disabled:cursor-not-allowed disabled:opacity-70">
            <RefreshCw
              aria-hidden="true"
              className={`h-4 w-4 ${isRetrying ? "animate-spin" : ""}`}
            />
            {isRetrying ? "Retrying" : "Retry"}
          </button>
        </div>
      </div>
    </div>
  );
}

function CompareInvalidSelection({ onClearAll }: { onClearAll: () => void }) {
  return (
    <div className="mx-auto max-w-2xl rounded-lg border border-[var(--state-error)] bg-[color-mix(in_srgb,var(--state-error)_12%,transparent)] p-6">
      <div className="flex gap-3">
        <AlertCircle
          aria-hidden="true"
          className="mt-0.5 h-5 w-5 shrink-0 text-[var(--state-error)]"
        />
        <div>
          <h1 className="text-lg font-semibold text-[var(--text-primary)]">
            No valid colleges selected for comparison
          </h1>
          <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
            Choose at least two colleges from the listing page, then return here
            to compare fees, ratings, and placement rates.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[var(--border-default)] px-4 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--state-error)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]">
              <Trash2 aria-hidden="true" className="h-4 w-4" />
              Clear comparison
            </button>
            <Link
              href="/colleges"
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-4 text-sm font-semibold text-[var(--bg-base)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              Back to colleges
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
