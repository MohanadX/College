import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CollegeDetailClient } from "@/components/college-detail-client";

interface CollegeDetailPageProps {
  params: Promise<{ id: string; slug: string }>;
}

async function fetchCollege(id: string) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
  const response = await fetch(`${baseUrl}/api/colleges/${id}`, {
    cache: "no-store",
  });

  if (!response.ok) {
    return null;
  }

  const result = await response.json();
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

  return <CollegeDetailClient college={college} expectedSlug={slug} />;
}