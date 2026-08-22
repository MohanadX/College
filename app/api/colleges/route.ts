import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";
import type { CollegeQuery } from "@/lib/validations";
import { CollegeQuerySchema } from "@/lib/validations";

const collegeSelect = {
  id: true,
  slug: true,
  name: true,
  location: true,
  city: true,
  state: true,
  type: true,
  fees: true,
  rating: true,
  reviewCount: true,
  established: true,
  description: true,
  imageUrl: true,
  placement: {
    select: {
      avgPackage: true,
      placementRate: true,
    },
  },
} satisfies Prisma.CollegeSelect;

export async function GET(request: NextRequest) {
  const parsed = CollegeQuerySchema.safeParse(
    Object.fromEntries(request.nextUrl.searchParams.entries()), // handle duplicate params
  );

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Invalid query parameters", details: parsed.error.issues },
      { status: 400 },
    );
  }

  const query = parsed.data;
  const hasIdFilter = Boolean(query.ids?.length);
  const limit = hasIdFilter
    ? query.ids?.length ?? query.limit
    : query.featured
      ? Math.min(query.limit, 6)
      : query.limit;
  const page = hasIdFilter || query.featured ? 1 : query.page;
  const skip = (page - 1) * limit;

  const where = buildCollegeWhere(query);

  try {
    const [data, total] = await Promise.all([
      prisma.college.findMany({
        where,
        select: collegeSelect,
        orderBy: buildCollegeOrderBy(query.sort),
        skip,
        take: limit,
      }),
      prisma.college.count({ where }),
    ]);

    const totalPages = Math.max(1, Math.ceil(total / limit));

    return NextResponse.json({
      data,
      meta: {
        total,
        page,
        limit,
        totalPages,
        hasNextPage: page < totalPages,
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Unable to load colleges" },
      { status: 500 },
    );
  }
}

function buildCollegeWhere(query: CollegeQuery): Prisma.CollegeWhereInput {
  const filters: Prisma.CollegeWhereInput[] = [];

  if (query.q) {
    filters.push({
      OR: [
        { name: { contains: query.q, mode: "insensitive" } },
        { location: { contains: query.q, mode: "insensitive" } },
        { city: { contains: query.q, mode: "insensitive" } },
        { state: { contains: query.q, mode: "insensitive" } },
      ],
    });
  }

  if (query.location) {
    filters.push({
      OR: [
        { location: { contains: query.location, mode: "insensitive" } },
        { city: { contains: query.location, mode: "insensitive" } },
        { state: { contains: query.location, mode: "insensitive" } },
      ],
    });
  }

  if (query.type) filters.push({ type: query.type });
  if (query.ids?.length) {
    filters.push({ id: { in: query.ids } });
  }
  if (query.minRating !== undefined) {
    filters.push({ rating: { gte: query.minRating } });
  }
  if (query.minFees !== undefined || query.maxFees !== undefined) {
    filters.push({
      fees: {
        ...(query.minFees !== undefined ? { gte: query.minFees } : {}),
        ...(query.maxFees !== undefined ? { lte: query.maxFees } : {}),
      },
    });
  }

  return filters.length > 0 ? { AND: filters } : {};
}

function buildCollegeOrderBy(
  sort: CollegeQuery["sort"],
): Prisma.CollegeOrderByWithRelationInput[] {
  if (sort === "fees-low")
    return [{ fees: "asc" }, { rating: "desc" }, { id: "asc" }];
  if (sort === "fees-high")
    return [{ fees: "desc" }, { rating: "desc" }, { id: "asc" }];
  if (sort === "newest") return [{ createdAt: "desc" }, { id: "asc" }];

  return [{ rating: "desc" }, { reviewCount: "desc" }, { id: "asc" }];
}
