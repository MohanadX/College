import { headers } from "next/headers";
import type { CollegeListResponse, CollegeSearchParams } from "@/lib/colleges";
import { toCollegeSearchParams } from "@/lib/colleges";

type ServerCollegeSearchParams = CollegeSearchParams & {
  featured?: boolean;
};

async function getBaseUrl() {
  const requestHeaders = await headers();
  const host = requestHeaders.get("host") ?? "localhost:3000";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? "http";

  console.log("Protocol and Host: ", `${protocol}://${host}`);
  return `${protocol}://${host}`;
}

export async function fetchCollegesFromApi(
  input: ServerCollegeSearchParams,
  cache: RequestCache = "no-store",
): Promise<CollegeListResponse> {
  const params = toCollegeSearchParams(input);

  if (input.featured !== undefined) {
    params.set("featured", String(input.featured));
  }

  const url = new URL(`/api/colleges?${params.toString()}`, await getBaseUrl());
  const response = await fetch(url, { cache });

  if (!response.ok) {
    throw new Error(
      `Unable to load colleges: ${response.statusText}, ${response.status}`,
    );
  }

  return response.json() as Promise<CollegeListResponse>;
}
