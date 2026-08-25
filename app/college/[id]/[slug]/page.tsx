import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { CollegeDetailClient } from "@/components/college-detail-client";
import type { CollegeDetailResponse, CollegeDetail } from "@/lib/colleges";

interface CollegeDetailPageProps {
  params: Promise<{ id: string; slug: string }>;
}

async function fetchCollege(id: string): Promise<CollegeDetail | null> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const response = await fetch(`${baseUrl}/api/colleges/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    if (response.status === 404) {
      return null;
    }
    throw new Error(`Failed to fetch college: ${response.status}`);
  }

  const result = (await response.json()) as CollegeDetailResponse;
  return result.data;
}

export async function generateMetadata({
  params,
}: CollegeDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const college = await fetchCollege(id);

  if (!college) {
    return {
      title: "College Not Found | Collegy",
    };
  }

  return {
    title: `${college.name} | Collegy`,
    description: college.description.slice(0, 160),
    openGraph: {
      title: `${college.name} | Collegy`,
      description: college.description.slice(0, 160),
      type: "website",
      images: college.imageUrl ? [college.imageUrl] : [],
    },
  };
}

export default async function CollegeDetailPage({
  params,
}: CollegeDetailPageProps) {
  const { id, slug } = await params;
  const college = await fetchCollege(id);

  if (!college) {
    notFound();
  }

  if (college.slug !== slug) {
    redirect(`/college/${college.id}/${college.slug}`);
  }

  return <CollegeDetailClient college={college} expectedSlug={slug} />;
}
