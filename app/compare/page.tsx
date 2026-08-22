import type { Metadata } from "next";
import { CompareMatrix } from "@/components/compare-matrix";

export const metadata: Metadata = {
  title: "Compare Colleges | Collegy",
  description: "Compare selected colleges by fees, ratings, and placements.",
};

export default function ComparePage() {
  return (
    <section className="bg-[var(--bg-base)]">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <CompareMatrix />
      </div>
    </section>
  );
}

