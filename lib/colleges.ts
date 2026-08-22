import type { CollegeQuery } from "@/lib/validations";

export type CollegeListItem = {
  id: string;
  slug: string;
  name: string;
  location: string;
  city: string;
  state: string;
  type: string;
  fees: number;
  rating: number;
  reviewCount: number;
  established: number | null;
  description: string;
  imageUrl: string | null;
  placement: {
    avgPackage: number;
    placementRate: number;
  } | null;
};

export type CollegeCourse = {
  id: string;
  name: string;
  level: string;
  duration: string;
  fees: number;
  seats: number | null;
  eligibility: string | null;
};

export type CollegePlacement = {
  id: string;
  avgPackage: number;
  highestPackage: number;
  medianPackage: number;
  placementRate: number;
  year: number;
  topRecruiters: string[];
} | null;

export type CollegeReview = {
  id: string;
  authorName: string;
  rating: number;
  title: string;
  body: string;
  batch: string | null;
  createdAt: string;
};

export type CollegeDetail = {
  id: string;
  slug: string;
  name: string;
  location: string;
  city: string;
  state: string;
  country: string;
  type: string;
  fees: number;
  rating: number;
  reviewCount: number;
  established: number | null;
  description: string;
  imageUrl: string | null;
  website: string | null;
  courses: CollegeCourse[];
  placement: CollegePlacement;
  reviews: CollegeReview[];
};

export type CollegeDetailResponse = {
  data: CollegeDetail;
};

export type CollegeListMeta = {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  hasNextPage: boolean;
};

export type CollegeListResponse = {
  data: CollegeListItem[];
  meta: CollegeListMeta;
};

export type CollegeSearchParams = Partial<
  Pick<
    CollegeQuery,
    | "q"
    | "location"
    | "type"
    | "minFees"
    | "maxFees"
    | "minRating"
    | "page"
    | "limit"
    | "sort"
  >
>;

export function toCollegeSearchParams(
  input: CollegeSearchParams,
): URLSearchParams {
  const params = new URLSearchParams();

  Object.entries(input).forEach(([key, value]) => {
    if (value === undefined || value === null || value === "") return;
    params.set(key, String(value));
  });

  return params;
}

export async function fetchColleges(
  input: CollegeSearchParams & { featured?: boolean },
  signal: AbortSignal,
): Promise<CollegeListResponse> {
  const params = toCollegeSearchParams(input);

  if (input.featured !== undefined) {
    params.set("featured", String(input.featured));
  }

  const response = await fetch(`/api/colleges?${params.toString()}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error("Unable to load colleges");
  }

  return response.json() as Promise<CollegeListResponse>;
}

export async function fetchCollegesByIds(
  ids: string[],
  signal: AbortSignal,
): Promise<CollegeListResponse> {
  const params = new URLSearchParams();
  params.set("ids", ids.join(","));
  params.set("limit", String(ids.length));

  const response = await fetch(`/api/colleges?${params.toString()}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error("Unable to load selected colleges");
  }

  return response.json() as Promise<CollegeListResponse>;
}

export function formatFees(value: number): string {
  if (value >= 100000) {
    return `Rs. ${(value / 100000).toFixed(value % 100000 === 0 ? 0 : 1)}L`;
  }

  return `Rs. ${new Intl.NumberFormat("en-IN").format(value)}`;
}

export function formatPackage(value: number): string {
  return `${(value / 100000).toFixed(value % 100000 === 0 ? 0 : 1)} LPA`;
}

export async function fetchCollegeById(
  id: string,
  signal: AbortSignal,
): Promise<CollegeDetailResponse> {
  const response = await fetch(`/api/colleges/${id}`, { signal });

  if (!response.ok) {
    if (response.status === 404) {
      throw new Error("College not found");
    }
    throw new Error("Unable to load college");
  }

  return response.json() as Promise<CollegeDetailResponse>;
}
