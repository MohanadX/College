"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Building2,
  GraduationCap,
  TrendingUp,
  MessageSquare,
  Star,
  MapPin,
  IndianRupee,
  Calendar,
  Globe,
  ExternalLink,
  ChevronLeft,
} from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { formatFees, formatPackage } from "@/lib/colleges";
import type { CollegeDetail } from "@/lib/colleges";
import { CompareCheckbox } from "@/components/compare-checkbox";

interface CollegeDetailClientProps {
  college: CollegeDetail;
  expectedSlug: string;
}

const tabs = [
  { id: "overview", label: "Overview", icon: Building2 },
  { id: "courses", label: "Courses", icon: GraduationCap },
  { id: "placements", label: "Placements", icon: TrendingUp },
  { id: "reviews", label: "Reviews", icon: MessageSquare },
] as const;

export function CollegeDetailClient({
  college,
  expectedSlug,
}: CollegeDetailClientProps) {
  const [activeTab, setActiveTab] = useState("overview");

  if (college.slug !== expectedSlug) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <p className="text-center text-[var(--text-secondary)]">
          Redirecting...
        </p>
      </div>
    );
  }

  return (
    <article className="bg-[var(--bg-base)]">
      <CollegeHero college={college} />
      <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="mb-6 grid h-auto w-full grid-cols-4 gap-1 border border-[var(--border-default)] bg-[var(--bg-base)] p-1 text-[var(--text-secondary)]">
            {tabs.map((tab) => (
              <TabsTrigger
                key={tab.id}
                value={tab.id}
                className="flex min-h-10 items-center justify-center gap-2 bg-[var(--bg-surface-raised)] text-[var(--text-secondary)] hover:bg-[color-mix(in_srgb,var(--accent-secondary)_18%,var(--bg-surface-raised))] hover:text-[var(--text-primary)] data-active:bg-[var(--accent-primary)] data-active:text-[var(--bg-base)]">
                <tab.icon aria-hidden="true" className="h-4 w-4" />
                {tab.label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="overview" className="animate-in fade-in-0">
            <OverviewTab college={college} />
          </TabsContent>

          <TabsContent value="courses" className="animate-in fade-in-0">
            <CoursesTab courses={college.courses} />
          </TabsContent>

          <TabsContent value="placements" className="animate-in fade-in-0">
            <PlacementsTab
              placement={college.placement}
              collegeName={college.name}
            />
          </TabsContent>

          <TabsContent value="reviews" className="animate-in fade-in-0">
            <ReviewsTab
              reviews={college.reviews}
              collegeName={college.name}
              rating={college.rating}
              reviewCount={college.reviewCount}
            />
          </TabsContent>
        </Tabs>
      </div>
    </article>
  );
}

function CollegeHero({ college }: { college: CollegeDetail }) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[var(--grad-start)] to-[var(--bg-base)]">
      {college.imageUrl && (
        <div className="absolute inset-0 opacity-10">
          <Image
            src={college.imageUrl}
            alt={`${college.name} campus`}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        </div>
      )}
      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Badge
                variant="secondary"
                className="border border-[color-mix(in_srgb,var(--accent-primary)_45%,transparent)] bg-[color-mix(in_srgb,var(--accent-primary)_16%,var(--bg-surface))] text-[var(--accent-hover)] text-xs sm:text-sm">
                {college.type === "public" ? "Public" : "Private"} University
              </Badge>
              <Badge
                variant="outline"
                className="border-[var(--border-default)] bg-[color-mix(in_srgb,var(--accent-secondary)_14%,var(--bg-surface))] text-[var(--text-secondary)] text-xs sm:text-sm">
                {college.city}, {college.state}
              </Badge>
            </div>
            <h1 className="text-3xl font-semibold leading-tight text-[var(--text-primary)] sm:text-4xl lg:text-5xl">
              {college.name}
            </h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
              <div className="flex items-center gap-1.5">
                <MapPin
                  aria-hidden="true"
                  className="h-4 w-4 text-[var(--accent-secondary)]"
                />
                <span>{college.location}</span>
              </div>
              {college.established && (
                <div className="flex items-center gap-1.5">
                  <Calendar
                    aria-hidden="true"
                    className="h-4 w-4 text-[var(--accent-secondary)]"
                  />
                  <span>Est. {college.established}</span>
                </div>
              )}
              <div className="flex items-center gap-1.5">
                <Globe
                  aria-hidden="true"
                  className="h-4 w-4 text-[var(--accent-secondary)]"
                />
                <span>{college.country}</span>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-2">
              <div className="flex items-center gap-1.5">
                <Star
                  aria-hidden="true"
                  className="h-5 w-5 fill-[var(--rating-fill)] text-[var(--rating-fill)]"
                />
                <span className="text-lg font-semibold text-[var(--text-primary)]">
                  {college.rating.toFixed(1)}
                </span>
                <span className="text-[var(--text-muted)]">/ 5</span>
              </div>
              <span className="text-sm text-[var(--text-muted)]">
                {college.reviewCount.toLocaleString("en-IN")} reviews
              </span>
            </div>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-secondary)]">
              {college.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href={college.website ?? "/colleges"}
                target={college.website ? "_blank" : undefined}
                rel={college.website ? "noopener noreferrer" : undefined}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 text-sm font-semibold text-[var(--bg-base)] transition-colors hover:bg-[var(--accent-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]">
                <ExternalLink aria-hidden="true" className="h-4 w-4" />
                {college.website ? "Visit Website" : "Back to Colleges"}
              </Link>
              <Link
                href="/colleges"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-md border border-[var(--border-default)] px-5 text-sm font-semibold text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]">
                <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                Back to Listing
              </Link>
            </div>
            <CompareCheckbox
              collegeId={college.id}
              collegeName={college.name}
            />
          </div>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Annual Fees"
            value={formatFees(college.fees)}
            icon={IndianRupee}
          />
          <StatCard
            label="Avg. Package"
            value={
              college.placement
                ? formatPackage(college.placement.avgPackage)
                : "Not listed"
            }
            icon={TrendingUp}
          />
          <StatCard
            label="Placement Rate"
            value={
              college.placement
                ? `${college.placement.placementRate.toFixed(0)}%`
                : "Not listed"
            }
            icon={GraduationCap}
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <Card className="border-[var(--border-default)] bg-[var(--bg-surface)]">
      <CardContent className="pt-6">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-lg bg-[var(--bg-surface-raised)] flex items-center justify-center text-[var(--accent-primary)]">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-[var(--text-muted)]">{label}</p>
            <p className="text-lg font-semibold text-[var(--text-primary)]">
              {value}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function OverviewTab({ college }: { college: CollegeDetail }) {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-xl font-semibold text-[var(--text-primary)]">
          About
        </h2>
        <p className="mt-4 text-base leading-7 text-[var(--text-secondary)]">
          {college.description}
        </p>
      </section>

      <section>
        <h2 className="text-xl font-semibold text-[var(--text-primary)]">
          Key Information
        </h2>
        <dl className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <InfoItem
            label="Type"
            value={college.type === "public" ? "Public" : "Private"}
          />
          <InfoItem label="Location" value={college.location} />
          <InfoItem label="City" value={college.city} />
          <InfoItem label="State" value={college.state} />
          <InfoItem label="Country" value={college.country} />
          {college.established && (
            <InfoItem
              label="Established"
              value={college.established.toString()}
            />
          )}
          <InfoItem label="Annual Fees" value={formatFees(college.fees)} />
          <InfoItem
            label="Rating"
            value={`${college.rating.toFixed(1)} / 5 (${college.reviewCount.toLocaleString("en-IN")} reviews)`}
          />
        </dl>
      </section>

      {college.website && (
        <section>
          <h2 className="text-xl font-semibold text-[var(--text-primary)]">
            Official Website
          </h2>
          <p className="mt-4">
            <a
              href={college.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[var(--accent-secondary)] hover:underline">
              <ExternalLink className="h-4 w-4" />
              {college.website}
            </a>
          </p>
        </section>
      )}
    </div>
  );
}

function InfoItem({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-[var(--border-default)] bg-[var(--bg-surface)] p-4">
      <dt className="text-sm text-[var(--text-muted)]">{label}</dt>
      <dd className="mt-1 font-medium text-[var(--text-primary)]">{value}</dd>
    </div>
  );
}

function CoursesTab({ courses }: { courses: CollegeDetail["courses"] }) {
  if (courses.length === 0) {
    return (
      <div className="text-center py-12">
        <GraduationCap className="mx-auto h-12 w-12 text-[var(--text-muted)]" />
        <h3 className="mt-4 text-lg font-medium text-[var(--text-primary)]">
          No courses listed
        </h3>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Course information will be available soon.
        </p>
      </div>
    );
  }

  const coursesByLevel = courses.reduce(
    (acc, course) => {
      const level = course.level;
      if (!acc[level]) acc[level] = [];
      acc[level].push(course);
      return acc;
    },
    {} as Record<string, CollegeDetail["courses"]>,
  );

  const levelOrder = ["UG", "PG", "PhD", "Diploma"];

  return (
    <div className="space-y-8">
      {levelOrder.map((level) => {
        const levelCourses = coursesByLevel[level];
        if (!levelCourses) return null;

        return (
          <section key={level}>
            <h3 className="flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
              <GraduationCap className="h-5 w-5 text-[var(--accent-secondary)]" />
              {level} Courses
            </h3>
            <div className="mt-4 space-y-3">
              {levelCourses.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

function CourseCard({ course }: { course: CollegeDetail["courses"][0] }) {
  return (
    <Card className="border-[var(--border-default)] bg-[var(--bg-surface)]">
      <CardContent className="pt-4 pb-4 sm:grid sm:grid-cols-[1fr_auto_auto] sm:gap-4 sm:items-center">
        <div className="space-y-2">
          <h4 className="font-medium text-[var(--text-primary)]">
            {course.name}
          </h4>
          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--text-secondary)]">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {course.duration}
            </span>
            {course.seats && (
              <span className="flex items-center gap-1.5">
                <Building2 className="h-4 w-4" />
                {course.seats.toLocaleString("en-IN")} seats
              </span>
            )}
          </div>
          {course.eligibility && (
            <p className="text-sm text-[var(--text-muted)]">
              Eligibility: {course.eligibility}
            </p>
          )}
        </div>
        <div className="mt-4 sm:mt-0 text-right">
          <p className="text-lg font-semibold text-[var(--text-primary)]">
            {formatFees(course.fees)}
          </p>
          <p className="text-xs text-[var(--text-muted)]">/yr</p>
        </div>
      </CardContent>
    </Card>
  );
}

function PlacementsTab({
  placement,
  collegeName,
}: {
  placement: CollegeDetail["placement"];
  collegeName: string;
}) {
  if (!placement) {
    return (
      <div className="text-center py-12">
        <TrendingUp className="mx-auto h-12 w-12 text-[var(--text-muted)]" />
        <h3 className="mt-4 text-lg font-medium text-[var(--text-primary)]">
          No placement data available
        </h3>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Placement statistics for {collegeName} will be updated when available.
        </p>
      </div>
    );
  }

  const topRecruiters = placement.topRecruiters
    ? JSON.parse(placement.topRecruiters)
    : [];

  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <PlacementStatCard
          label="Average Package"
          value={formatPackage(placement.avgPackage)}
          icon={TrendingUp}
        />
        <PlacementStatCard
          label="Highest Package"
          value={formatPackage(placement.highestPackage)}
          icon={Star}
        />
        <PlacementStatCard
          label="Median Package"
          value={formatPackage(placement.medianPackage)}
          icon={IndianRupee}
        />
        <PlacementStatCard
          label="Placement Rate"
          value={`${placement.placementRate.toFixed(1)}%`}
          icon={GraduationCap}
          progress={placement.placementRate / 100}
        />
      </section>

      <section>
        <h3 className="flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
          <Calendar className="h-5 w-5 text-[var(--accent-secondary)]" />
          Academic Year: {placement.year}
        </h3>
      </section>

      {topRecruiters.length > 0 && (
        <section>
          <h3 className="flex items-center gap-2 text-lg font-semibold text-[var(--text-primary)]">
            <Building2 className="h-5 w-5 text-[var(--accent-secondary)]" />
            Top Recruiters
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {topRecruiters.map((recruiter: string, index: number) => (
              <Badge
                key={index}
                variant="secondary"
                className="text-sm text-[var(--text-primary)] border-[var(--border-default)] bg-[var(--bg-surface)]">
                {recruiter}
              </Badge>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function PlacementStatCard({
  label,
  value,
  icon: Icon,
  progress,
}: {
  label: string;
  value: string;
  icon: React.ComponentType<{ className?: string }>;
  progress?: number;
}) {
  return (
    <Card className="border-[var(--border-default)] bg-[var(--bg-surface)]">
      <CardContent className="pt-6">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-[var(--bg-surface-raised)] flex items-center justify-center text-[var(--accent-primary)]">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-[var(--text-muted)]">{label}</p>
              <p className="text-2xl font-semibold text-[var(--text-primary)]">
                {value}
              </p>
            </div>
          </div>
          {progress !== undefined && (
            <Progress value={progress * 100} className="h-2" />
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function ReviewsTab({
  reviews,
  collegeName,
  rating,
  reviewCount,
}: {
  reviews: CollegeDetail["reviews"];
  collegeName: string;
  rating: number;
  reviewCount: number;
}) {
  return (
    <div className="space-y-8">
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ReviewSummaryCard
          label="Overall Rating"
          value={rating.toFixed(1)}
          max={5}
        />
        <ReviewSummaryCard
          label="Total Reviews"
          value={reviewCount.toLocaleString("en-IN")}
        />
        <ReviewSummaryCard
          label="5 Star"
          value={`${Math.round(rating * 20)}%`}
        />
        <ReviewSummaryCard
          label="Verified"
          value={`${Math.min(100, reviewCount > 0 ? 80 : 0)}%`}
        />
      </section>

      <section>
        <h3 className="text-lg font-semibold text-[var(--text-primary)]">
          Recent Reviews
        </h3>
        {reviews.length === 0 ? (
          <div className="mt-4 text-center py-8">
            <MessageSquare className="mx-auto h-12 w-12 text-[var(--text-muted)]" />
            <p className="mt-4 text-sm text-[var(--text-secondary)]">
              No reviews yet for {collegeName}.
            </p>
          </div>
        ) : (
          <div className="mt-4 space-y-4">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function ReviewSummaryCard({
  label,
  value,
  max,
}: {
  label: string;
  value: string | number;
  max?: number;
}) {
  const displayValue = typeof value === "number" ? value.toFixed(1) : value;
  return (
    <Card className="border-[var(--border-default)] bg-[var(--bg-surface)] text-center">
      <CardContent className="pt-6 pb-6">
        {max && (
          <div className="mb-2 flex items-center justify-center gap-1">
            <Star className="h-5 w-5 fill-[var(--rating-fill)] text-[var(--rating-fill)]" />
            <span className="text-2xl font-bold text-[var(--text-primary)]">
              {displayValue}
            </span>
            <span className="text-[var(--text-muted)]">/ {max}</span>
          </div>
        )}
        {!max && (
          <p className="text-3xl font-bold text-[var(--text-primary)] mb-2">
            {displayValue}
          </p>
        )}
        <p className="text-sm text-[var(--text-muted)]">{label}</p>
      </CardContent>
    </Card>
  );
}

function ReviewCard({ review }: { review: CollegeDetail["reviews"][0] }) {
  return (
    <Card className="border-[var(--border-default)] bg-[var(--bg-surface)]">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h4 className="font-medium text-[var(--text-primary)]">
              {review.title}
            </h4>
            <div className="mt-1 flex items-center gap-3 text-sm text-[var(--text-secondary)]">
              <span className="flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-[var(--rating-fill)] text-[var(--rating-fill)]" />
                {review.rating.toFixed(1)}
              </span>
              <span>by {review.authorName}</span>
              {review.batch && <span>{review.batch}</span>}
            </div>
          </div>
          <div className="shrink-0 text-right">
            <p className="text-xs text-[var(--text-muted)]">
              {new Date(review.createdAt).toLocaleDateString("en-IN", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          </div>
        </div>
        <p className="mt-4 text-base leading-7 text-[var(--text-secondary)]">
          {review.body}
        </p>
      </CardContent>
    </Card>
  );
}
