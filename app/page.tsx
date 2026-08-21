import { Suspense } from "react";
import Image from "next/image";
import {
  FeaturedColleges,
  FeaturedCollegesSkeleton,
} from "@/components/featured-colleges";
import { HomeSearch } from "@/components/home-search";
import { fetchCollegesFromApi } from "@/lib/server-colleges";

async function FeaturedCollegesSection() {
  const featured = await fetchCollegesFromApi({
    featured: true,
    limit: 3,
    sort: "rating",
  });

  return <FeaturedColleges colleges={featured.data} />;
}

export default function Home() {
  return (
    <>
      <section className="relative flex min-h-[calc(100vh-4rem)] items-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1562774053-701939374585?w=1800&q=80"
          alt="College campus walkway"
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[color-mix(in_srgb,var(--bg-base)_74%,transparent)]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[var(--bg-base)] to-transparent" />
        <div className="relative mx-auto w-full max-w-5xl px-4 py-20 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-normal text-[var(--accent-primary)]">
            College discovery platform
          </p>
          <h1 className="mx-auto mt-4 max-w-4xl text-5xl font-semibold leading-tight tracking-normal text-[var(--text-primary)] sm:text-6xl">
            Find colleges by fit, fees, location, and outcomes
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[var(--text-secondary)]">
            Search curated Indian colleges with practical signals: annual fees,
            public or private type, student rating, and placement data.
          </p>
          <HomeSearch />
        </div>
      </section>
      <Suspense fallback={<FeaturedCollegesSkeleton />}>
        <FeaturedCollegesSection />
      </Suspense>
    </>
  );
}
