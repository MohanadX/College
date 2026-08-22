import { NextRequest, NextResponse } from "next/server";
import { Prisma } from "@/generated/prisma/client";
import { prisma } from "@/lib/db";

const collegeDetailSelect = {
  id: true,
  slug: true,
  name: true,
  location: true,
  city: true,
  state: true,
  country: true,
  type: true,
  fees: true,
  rating: true,
  reviewCount: true,
  established: true,
  description: true,
  imageUrl: true,
  website: true,
  courses: {
    select: {
      id: true,
      name: true,
      level: true,
      duration: true,
      fees: true,
      seats: true,
      eligibility: true,
    },
    orderBy: { level: "asc" },
  },
  placement: {
    select: {
      id: true,
      avgPackage: true,
      highestPackage: true,
      medianPackage: true,
      placementRate: true,
      year: true,
      topRecruiters: true,
    },
  },
  reviews: {
    select: {
      id: true,
      authorName: true,
      rating: true,
      title: true,
      body: true,
      batch: true,
      createdAt: true,
    },
    orderBy: { createdAt: "desc" },
    take: 10,
  },
} satisfies Prisma.CollegeSelect;

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  if (!id || typeof id !== "string") {
    return NextResponse.json(
      { error: "Invalid college ID" },
      { status: 400 },
    );
  }

  try {
    const college = await prisma.college.findUnique({
      where: { id },
      select: collegeDetailSelect,
    });

    if (!college) {
      return NextResponse.json(
        { error: "College not found" },
        { status: 404 },
      );
    }

    // Deserialize and validate topRecruiters
    if (college.placement) {
      let topRecruiters: string[] = [];

      if (college.placement.topRecruiters) {
        try {
          const parsed = JSON.parse(college.placement.topRecruiters);
          if (Array.isArray(parsed) && parsed.every(item => typeof item === 'string')) {
            topRecruiters = parsed;
          }
        } catch {
          // Invalid JSON, use empty array
        }
      }

      return NextResponse.json({
        data: {
          ...college,
          placement: {
            ...college.placement,
            topRecruiters,
          },
        },
      });
    }

    return NextResponse.json({ data: college });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Unable to load college" },
      { status: 500 },
    );
  }
}