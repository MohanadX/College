import { Suspense } from "react";
import type { Metadata } from "next";
import type { CollegeSearchParams } from "@/lib/colleges";
import { CollegeExplorer } from "@/components/college-explorer";
import CollegesLoading from "@/app/colleges/loading";
import { fetchCollegesFromApi } from "@/lib/server-colleges";

export const metadata: Metadata = {
  title: "Browse Colleges | Collegy",
  description: "Search and filter colleges by location, fees, rating, and type.",
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function toNumber(value: string | string[] | undefined) {
  const firstValue = firstParam(value);
  if (!firstValue) return undefined;
  const parsed = Number(firstValue);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function toCollegeType(value: string | string[] | undefined) {
  const firstValue = firstParam(value);
  return firstValue === "public" || firstValue === "private"
    ? firstValue
    : undefined;
}

function toSort(value: string | string[] | undefined) {
  const firstValue = firstParam(value);
  return firstValue === "fees-low" ||
    firstValue === "fees-high" ||
    firstValue === "newest"
    ? firstValue
    : "rating";
}

function parseCollegeSearchParams(
  rawParams: Awaited<PageProps<"/colleges">["searchParams"]>,
): CollegeSearchParams {
  return {
    q: firstParam(rawParams.q),
    location: firstParam(rawParams.location),
    type: toCollegeType(rawParams.type),
    minFees: toNumber(rawParams.minFees),
    maxFees: toNumber(rawParams.maxFees),
    minRating: toNumber(rawParams.minRating),
    page: toNumber(rawParams.page) ?? 1,
    limit: toNumber(rawParams.limit) ?? 12,
    sort: toSort(rawParams.sort),
  };
}

async function CollegeExplorerWithData({
  initialParams,
}: {
  initialParams: CollegeSearchParams;
}) {
  const initialData = await fetchCollegesFromApi(initialParams);

  return (
    <CollegeExplorer initialParams={initialParams} initialData={initialData} />
  );
}

export default async function CollegesPage({
  searchParams,
}: PageProps<"/colleges">) {
  const initialParams = parseCollegeSearchParams(await searchParams);

  return (
    <section className="bg-[var(--bg-base)]">
      <Suspense fallback={<CollegesLoading />}>
        <CollegeExplorerWithData initialParams={initialParams} />
      </Suspense>
    </section>
  );
}
