import type { CollegeListResponse, CollegeSearchParams } from "@/lib/colleges";
import { toCollegeSearchParams } from "@/lib/colleges";

type ServerCollegeSearchParams = CollegeSearchParams & {
  featured?: boolean;
};

function getBaseUrl() {
  const serverUrl = process.env.SERVER_URL?.trim();

  if (!serverUrl) {
    throw new Error("SERVER_URL is not set");
  }

  const normalizedUrl = /^[a-z][a-z\d+.-]*:\/\//i.test(serverUrl)
    ? serverUrl
    : `http://${serverUrl}`;

  return new URL(normalizedUrl).origin;
}

export async function fetchCollegesFromApi(
  input: ServerCollegeSearchParams,
  cache: RequestCache = "no-store",
): Promise<CollegeListResponse> {
  const params = toCollegeSearchParams(input);

  if (input.featured !== undefined) {
    params.set("featured", String(input.featured));
  }

  const url = new URL(`/api/colleges?${params.toString()}`, getBaseUrl());
  const response = await fetch(url, { cache });

  if (!response.ok) {
    throw new Error(
      `Unable to load colleges: ${response.statusText}, ${response.status}`,
    );
  }

  return response.json() as Promise<CollegeListResponse>;
}
