"use client";

import { SubmitEvent, useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Search, MapPin, Loader2 } from "lucide-react";
import { debounce } from "@/lib/utils";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import Image from "next/image";
import type { CollegeListResponse } from "@/lib/colleges";

type CollegeSearchResult = CollegeListResponse["data"][number];

export function HomeSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLFormElement>(null);

  function onSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsOpen(false);
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    router.push(`/colleges${params.size > 0 ? `?${params.toString()}` : ""}`);
  }

  const handleSearchCallRef = useRef(
    debounce((searchQuery: string) => {
      setDebouncedQuery(searchQuery);
    }, 300),
  );

  useEffect(() => {
    return () => {
      // cleanup timer
      handleSearchCallRef.current.cancel?.();
    };
  }, []);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const { data, error, isFetching, refetch } = useQuery({
    queryKey: ["searchColleges", debouncedQuery],
    queryFn: async ({ signal }): Promise<CollegeListResponse> => {
      if (!debouncedQuery.trim()) {
        return {
          data: [],
          meta: {
            total: 0,
            page: 1,
            limit: 5,
            totalPages: 1,
            hasNextPage: false,
          },
        };
      }
      const params = new URLSearchParams();
      params.set("q", debouncedQuery.trim()); // all fields search
      params.set("limit", "5");
      const res = await fetch(`/api/colleges?${params.toString()}`, {
        signal,
      });
      if (!res.ok) throw new Error("Failed to fetch colleges");
      const result = (await res.json()) as CollegeListResponse;
      return result;
    },
    enabled: debouncedQuery.trim().length > 0,
    staleTime: 10 * 60 * 1000,
  });

  const colleges = data?.data || [];
  const showResults = isOpen && debouncedQuery.trim().length > 0;

  return (
    <form
      ref={containerRef}
      onSubmit={onSubmit}
      className="mx-auto mt-8 flex w-full max-w-2xl flex-col gap-3 rounded-lg border border-[var(--border-default)] bg-[color-mix(in_srgb,var(--bg-base)_78%,transparent)] p-2 backdrop-blur-md sm:flex-row relative z-50"
      role="search">
      <label className="sr-only" htmlFor="home-college-search">
        Search colleges
      </label>
      <div className="flex min-h-12 flex-1 items-center gap-3 rounded-md bg-[var(--bg-surface)] px-4">
        <Search
          aria-hidden="true"
          className="h-5 w-5 text-[var(--accent-primary)]"
        />
        <input
          id="home-college-search"
          value={query}
          onFocus={() => setIsOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setIsOpen(true);
            handleSearchCallRef.current(event.target.value);
          }}
          autoComplete="off"
          placeholder="Search by college, city, or state"
          className="h-12 w-full bg-transparent text-base text-[var(--text-primary)] outline-none placeholder:text-[var(--text-muted)]"
        />
      </div>
      <button
        type="submit"
        className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-6 text-sm font-semibold text-[var(--bg-base)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]">
        <Search aria-hidden="true" className="h-4 w-4" />
        Search
      </button>

      {/* Autocomplete Dropdown */}
      {showResults && (
        <div className="absolute top-full left-0 right-0 mt-2 max-h-80 overflow-y-auto rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] shadow-xl z-50 py-2">
          {isFetching ? (
            <div className="flex items-center justify-center p-4 text-[var(--text-muted)]">
              <Loader2 className="h-5 w-5 animate-spin mr-2" />
              <span>Searching...</span>
            </div>
          ) : error ? (
            <div className="flex flex-col items-center gap-3 p-4 text-center text-sm text-[var(--text-muted)]">
              <span>Unable to search colleges right now.</span>
              <button
                type="button"
                onClick={() => refetch()}
                className="inline-flex h-9 items-center justify-center rounded-md border border-[var(--border-default)] px-3 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]">
                Retry
              </button>
            </div>
          ) : colleges.length > 0 ? (
            <ul className="flex flex-col">
              {colleges.map((college: CollegeSearchResult) => (
                <li key={college.id}>
                  <Link
                    href={`/college/${college.id}/${college.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-3 hover:bg-[var(--bg-hover)] transition-colors">
                    {college.imageUrl ? (
                      <Image
                        src={college.imageUrl}
                        alt={college.name}
                        width={40}
                        height={40}
                        className="rounded-md object-cover bg-[var(--bg-muted)]"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-md bg-[var(--bg-muted)] flex items-center justify-center text-xs font-semibold text-[var(--text-muted)]">
                        {college.name.charAt(0)}
                      </div>
                    )}
                    <div className="flex flex-col overflow-hidden">
                      <span className="truncate font-medium text-[var(--text-primary)]">
                        {college.name}
                      </span>
                      <span className="flex items-center gap-1 truncate text-xs text-[var(--text-muted)] mt-0.5">
                        <MapPin className="h-3 w-3" />
                        {college.city}, {college.state}
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="p-4 text-center text-sm text-[var(--text-muted)]">
              No colleges found for &quot;{debouncedQuery}&quot;
            </div>
          )}
        </div>
      )}
    </form>
  );
}
