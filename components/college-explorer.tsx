"use client";

import {
  ChangeEvent,
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
  useTransition,
  startTransition,
} from "react";
import {
  useInfiniteQuery,
  useQuery,
  keepPreviousData,
} from "@tanstack/react-query";
import { GitCompare, SlidersHorizontal, Search } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { CollegeListResponse, CollegeSearchParams } from "@/lib/colleges";
import { fetchColleges, toCollegeSearchParams } from "@/lib/colleges";
import { CollegeCard, CollegeCardSkeleton } from "@/components/college-card";
import { GoUpButton } from "@/components/go-up-button";
import { useCompareList } from "@/hooks/useCompareList";
import { debounce } from "@/lib/utils";

type ViewMode = "pages" | "infinite";

type CollegeExplorerProps = {
  initialParams: CollegeSearchParams;
  initialData: CollegeListResponse;
};

type DebouncedSearchFilter = ((q: string) => void) & {
  cancel?: () => void;
};

const defaultFilters: Required<
  Pick<CollegeSearchParams, "page" | "limit" | "sort">
> = {
  page: 1,
  limit: 12,
  sort: "rating",
};

function cleanParams(params: CollegeSearchParams): CollegeSearchParams {
  return Object.fromEntries(
    Object.entries(params).filter(
      ([, value]) => value !== undefined && value !== "",
    ),
  ) as CollegeSearchParams;
}

export function CollegeExplorer({
  initialParams,
  initialData,
}: CollegeExplorerProps) {
  const router = useRouter();
  const loadMoreRef = useRef<HTMLDivElement | null>(null);
  const [mode, setMode] = useState<ViewMode>("pages");
  const [filters, setFilters] = useState<CollegeSearchParams>({
    ...defaultFilters,
    ...initialParams,
  });
  const latestFiltersRef = useRef(filters);
  const [debouncedFilters, setDebouncedFilters] =
    useState<CollegeSearchParams>(filters);
  const debouncedSetFiltersRef = useRef(
    debounce((nextFilters: CollegeSearchParams) => {
      startTransition(() => {
        setDebouncedFilters(nextFilters);
      });
    }, 400),
  );

  const [searchValue, setSearchValue] = useState(filters.q ?? "");
  const debouncedSearchFilterRef = useRef<DebouncedSearchFilter | null>(null);

  useEffect(() => {
    const debouncedSearchFilter = debounce((q: string) => {
      const nextFilters = cleanParams({
        ...latestFiltersRef.current,
        q,
        page: 1,
      });

      startTransition(() => {
        debouncedSetFiltersRef.current.cancel?.();
        setFilters(nextFilters);
        setDebouncedFilters(nextFilters);
      });
    }, 400);

    debouncedSearchFilterRef.current = debouncedSearchFilter;

    return () => {
      debouncedSearchFilter.cancel?.();
      if (debouncedSearchFilterRef.current === debouncedSearchFilter) {
        debouncedSearchFilterRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    latestFiltersRef.current = filters;
  }, [filters]);

  useEffect(() => {
    return () => {
      debouncedSetFiltersRef.current.cancel?.();
    };
  }, []);

  // useEffect(() => {
  //   setSearchValue(filters.q ?? "");
  // }, [filters.q]);

  const pageFilters = useMemo(
    () => cleanParams({ ...defaultFilters, ...debouncedFilters }),
    [debouncedFilters],
  );
  const infiniteFilters = useMemo(() => {
    const { page: _page, ...rest } = pageFilters;
    return rest;
  }, [pageFilters]);

  useEffect(() => {
    const params = toCollegeSearchParams(pageFilters);
    startTransition(() => {
      router.replace(
        `/colleges${params.size > 0 ? `?${params.toString()}` : ""}`,
        {
          scroll: false,
        },
      );
    });
  }, [pageFilters, router]);

  const pagedQuery = useQuery({
    queryKey: ["colleges", "pages", pageFilters],
    queryFn: ({ signal }) => fetchColleges(pageFilters, signal),
    initialData:
      JSON.stringify(pageFilters) ===
      JSON.stringify(cleanParams({ ...defaultFilters, ...initialParams }))
        ? initialData
        : undefined,
    placeholderData: keepPreviousData,
    enabled: mode === "pages",
    staleTime: 10 * 60 * 1000,
  });

  const infiniteQuery = useInfiniteQuery({
    queryKey: ["colleges", "infinite", infiniteFilters],
    queryFn: ({ pageParam, signal }) =>
      fetchColleges({ ...infiniteFilters, page: pageParam }, signal),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.meta.hasNextPage ? lastPage.meta.page + 1 : undefined,
    enabled: mode === "infinite",
    staleTime: 10 * 60 * 1000,
  });

  useEffect(() => {
    if (mode !== "infinite") return;
    const node = loadMoreRef.current;
    if (!node) return;

    const observer = new IntersectionObserver((entries) => {
      const firstEntry = entries[0];
      if (
        firstEntry?.isIntersecting &&
        infiniteQuery.hasNextPage &&
        !infiniteQuery.isFetchingNextPage
      ) {
        void infiniteQuery.fetchNextPage();
      }
    });

    observer.observe(node);
    return () => observer.disconnect();
  }, [
    infiniteQuery.fetchNextPage,
    infiniteQuery.hasNextPage,
    infiniteQuery.isFetchingNextPage,
    mode,
  ]);

  const visibleColleges =
    mode === "pages"
      ? (pagedQuery.data?.data ?? [])
      : (infiniteQuery.data?.pages.flatMap((page) => page.data) ?? []);
  const meta =
    mode === "pages"
      ? (pagedQuery.data?.meta ?? initialData.meta)
      : (infiniteQuery.data?.pages.at(-1)?.meta ?? initialData.meta);
  const isLoading =
    mode === "pages" ? pagedQuery.isLoading : infiniteQuery.isLoading;
  const isError = mode === "pages" ? pagedQuery.isError : infiniteQuery.isError;

  function updateFilter(next: CollegeSearchParams) {
    setFilters((current) => {
      const nextFilters = cleanParams({ ...current, ...next, page: 1 });
      debouncedSetFiltersRef.current(nextFilters);
      return nextFilters;
    });
  }

  function updatePage(page: number) {
    startTransition(() => {
      const nextFilters = { ...latestFiltersRef.current, page };
      setFilters(nextFilters);
      debouncedSetFiltersRef.current.cancel?.();
      setDebouncedFilters(nextFilters);
    });
  }

  function onNumberInput(
    key: "minFees" | "maxFees" | "minRating",
    event: ChangeEvent<HTMLInputElement>,
  ) {
    const value = event.target.value;
    updateFilter({ [key]: value ? Number(value) : undefined });
  }

  function clearFilters() {
    debouncedSearchFilterRef.current?.cancel?.();
    setSearchValue("");
    updateFilter({
      q: "",
      location: "",
      type: undefined,
      minFees: undefined,
      maxFees: undefined,
      minRating: undefined,
      sort: "rating",
    });
  }

  return (
    <>
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[280px_1fr] lg:px-8">
        <aside className="hidden lg:block">
          <FilterPanel
            filters={filters}
            updateFilter={updateFilter}
            onNumberInput={onNumberInput}
            clearFilters={clearFilters}
          />
        </aside>

        <div className="space-y-6">
          <div className="space-y-5">
            <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-normal text-[var(--accent-primary)]">
                  College listing
                </p>
                <h1 className="mt-2 text-3xl font-semibold tracking-normal text-[var(--text-primary)] sm:text-4xl">
                  Search and compare colleges
                </h1>
                <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--text-secondary)]">
                  {meta.total.toLocaleString("en-IN")} colleges found across
                  ratings, fees, location, type, and placement signals.
                </p>
              </div>

              <div className="inline-flex rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-1">
                <button
                  type="button"
                  onClick={() => setMode("pages")}
                  className={`h-10 rounded-md px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] ${
                    mode === "pages"
                      ? "bg-[var(--accent-primary)] text-[var(--bg-base)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}>
                  Pages
                </button>
                <button
                  type="button"
                  onClick={() => setMode("infinite")}
                  className={`h-10 rounded-md px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] ${
                    mode === "infinite"
                      ? "bg-[var(--accent-primary)] text-[var(--bg-base)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}>
                  Infinite
                </button>
              </div>
            </div>

            <div className="flex min-h-12 items-center gap-3 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] px-4 focus-within:border-[var(--border-focus)] focus-within:ring-2 focus-within:ring-[var(--border-focus)]">
              <Search
                aria-hidden="true"
                className="h-5 w-5 text-[var(--accent-primary)]"
              />
              <label htmlFor="college-search" className="sr-only">
                Search colleges
              </label>
              <input
                id="college-search"
                value={searchValue}
                onChange={(event) => {
                  setSearchValue(event.target.value);
                  debouncedSearchFilterRef.current?.(event.target.value);
                }}
                placeholder="Search IIT, Mumbai, Delhi, management..."
                className="h-12 w-full bg-transparent text-base text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
              />
            </div>

            <details className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] lg:hidden">
              <summary className="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-sm font-semibold text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]">
                <SlidersHorizontal
                  aria-hidden="true"
                  className="h-4 w-4 text-[var(--accent-primary)]"
                />
                Filters
              </summary>
              <div className="border-t border-[var(--border-default)] p-4">
                <FilterPanel
                  filters={filters}
                  updateFilter={updateFilter}
                  onNumberInput={onNumberInput}
                  clearFilters={clearFilters}
                />
              </div>
            </details>
          </div>

          {isError ? (
            <div className="rounded-lg border border-[var(--state-error)] bg-[color-mix(in_srgb,var(--state-error)_12%,transparent)] p-5 text-sm text-[var(--text-primary)]">
              The college list could not be loaded. Please retry the search.
            </div>
          ) : (
            <CollegeGrid colleges={visibleColleges} isLoading={isLoading} />
          )}

          {mode === "pages" ? (
            <Pagination meta={meta} onPage={updatePage} />
          ) : (
            <div ref={loadMoreRef} className="flex justify-center py-4">
              {infiniteQuery.hasNextPage ? (
                <button
                  type="button"
                  onClick={() => void infiniteQuery.fetchNextPage()}
                  disabled={infiniteQuery.isFetchingNextPage}
                  className="h-11 rounded-md border border-[var(--border-default)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--accent-primary)] disabled:cursor-not-allowed disabled:text-[var(--text-muted)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]">
                  {infiniteQuery.isFetchingNextPage
                    ? "Loading..."
                    : "Load more"}
                </button>
              ) : (
                <p className="text-sm text-[var(--text-muted)]">
                  End of results
                </p>
              )}
            </div>
          )}
        </div>
      </div>
      <GoUpButton />
    </>
  );
}

type FilterPanelProps = {
  filters: CollegeSearchParams;
  updateFilter: (next: CollegeSearchParams) => void;
  clearFilters: () => void;
  onNumberInput: (
    key: "minFees" | "maxFees" | "minRating",
    event: ChangeEvent<HTMLInputElement>,
  ) => void;
};

function FilterPanel({
  filters,
  updateFilter,
  clearFilters,
  onNumberInput,
}: FilterPanelProps) {
  return (
    <div className="space-y-5 rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-4 lg:sticky lg:top-24">
      <div>
        <h2 className="text-base font-semibold text-[var(--text-primary)]">
          Refine results
        </h2>
        <p className="mt-1 text-sm text-[var(--text-muted)]">
          Filters update the URL automatically.
        </p>
      </div>

      <Field label="Location">
        <input
          value={filters.location ?? ""}
          onChange={(event) => updateFilter({ location: event.target.value })}
          placeholder="City or state"
          className="input-field"
        />
      </Field>

      <Field label="College type">
        <select
          value={filters.type ?? ""}
          onChange={(event) =>
            updateFilter({
              type:
                event.target.value === "public" ||
                event.target.value === "private"
                  ? event.target.value
                  : undefined,
            })
          }
          className="input-field">
          <option value="">All types</option>
          <option value="public">Public</option>
          <option value="private">Private</option>
        </select>
      </Field>

      <div className="grid grid-cols-2 gap-3">
        <Field label="Min fees">
          <input
            type="number"
            min={0}
            step={5000}
            value={filters.minFees ?? ""}
            onChange={(event) => onNumberInput("minFees", event)}
            className="input-field"
          />
        </Field>
        <Field label="Max fees">
          <input
            type="number"
            min={0}
            step={5000}
            value={filters.maxFees ?? ""}
            onChange={(event) => onNumberInput("maxFees", event)}
            className="input-field"
          />
        </Field>
      </div>

      <Field label="Minimum rating">
        <input
          type="number"
          min={0}
          max={5}
          step={0.1}
          value={filters.minRating ?? ""}
          onChange={(event) => onNumberInput("minRating", event)}
          className="input-field"
        />
      </Field>

      <Field label="Sort by">
        <select
          value={filters.sort ?? "rating"}
          onChange={(event) =>
            updateFilter({
              sort:
                event.target.value === "fees-low" ||
                event.target.value === "fees-high" ||
                event.target.value === "newest"
                  ? event.target.value
                  : "rating",
            })
          }
          className="input-field">
          <option value="rating">Rating</option>
          <option value="fees-low">Fees: low to high</option>
          <option value="fees-high">Fees: high to low</option>
          <option value="newest">Newest added</option>
        </select>
      </Field>

      <button
        type="button"
        onClick={clearFilters}
        className="h-10 w-full rounded-md border border-[var(--border-default)] text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]">
        Clear filters
      </button>

      <ComparePanelAction />
    </div>
  );
}

function ComparePanelAction() {
  const { selectedIds } = useCompareList();
  const canCompare = selectedIds.length >= 2;

  return (
    <div
      className="space-y-2 border-t border-[var(--border-default)] pt-5"
      suppressHydrationWarning>
      <Link
      suppressHydrationWarning
        href="/compare"
        aria-disabled={!canCompare}
        tabIndex={!canCompare ? -1 : undefined}
        onClick={(e) => {
          if (!canCompare) e.preventDefault();
        }}
        className={`inline-flex h-10 w-full items-center justify-center gap-2 rounded-md px-4 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)] ${
          canCompare
            ? "bg-[var(--accent-primary)] text-[var(--bg-base)] hover:bg-[var(--accent-hover)]"
            : "cursor-not-allowed border border-[var(--border-default)] text-[var(--text-muted)] pointer-events-none"
        }`}>
        <GitCompare aria-hidden="true" className="h-4 w-4" />
        Compare colleges
      </Link>

      <p className="text-xs leading-5 text-[var(--text-muted)]">
        Select 2 or 3 colleges to review fees, ratings, and placement rates side
        by side.
      </p>
    </div>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="block space-y-2 text-sm font-medium text-[var(--text-secondary)]">
      <span>{label}</span>
      {children}
    </label>
  );
}

function CollegeGrid({
  colleges,
  isLoading,
}: {
  colleges: CollegeListResponse["data"];
  isLoading: boolean;
}) {
  if (isLoading) {
    return (
      <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <CollegeCardSkeleton key={index} />
        ))}
      </div>
    );
  }

  if (colleges.length === 0) {
    return (
      <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-10 text-center">
        <h2 className="text-xl font-semibold text-[var(--text-primary)]">
          No colleges found
        </h2>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Try a broader search or remove a fee/rating filter.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-3">
      {colleges.map((college) => (
        <CollegeCard key={college.id} college={college} />
      ))}
    </div>
  );
}

function Pagination({
  meta,
  onPage,
}: {
  meta: CollegeListResponse["meta"];
  onPage: (page: number) => void;
}) {
  const pages = Array.from({ length: meta.totalPages }, (_, index) => index + 1)
    .filter(
      (page) =>
        page === 1 ||
        page === meta.totalPages ||
        Math.abs(page - meta.page) <= 1,
    )
    .slice(0, 7);

  const [, startTransition] = useTransition();

  return (
    <nav
      aria-label="College pagination"
      className="flex flex-wrap items-center justify-center gap-2 pt-2">
      <button
        type="button"
        disabled={meta.page <= 1}
        onClick={() =>
          startTransition(() => {
            onPage(meta.page - 1);
          })
        }
        className="pagination-button">
        Previous
      </button>
      {pages.map((page) => (
        <button
          key={page}
          type="button"
          aria-current={page === meta.page ? "page" : undefined}
          onClick={() =>
            startTransition(() => {
              onPage(page);
            })
          }
          className={`pagination-button ${
            page === meta.page
              ? "border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--bg-base)]"
              : ""
          }`}>
          {page}
        </button>
      ))}
      <button
        type="button"
        disabled={!meta.hasNextPage}
        onClick={() =>
          startTransition(() => {
            onPage(meta.page + 1);
          })
        }
        className="pagination-button">
        Next
      </button>
    </nav>
  );
}
