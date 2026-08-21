import Link from "next/link";
import { GraduationCap, Search } from "lucide-react";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-[var(--border-default)] bg-[color-mix(in_srgb,var(--bg-base)_92%,transparent)] backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-normal text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-md bg-[var(--accent-primary)] text-[var(--bg-base)]">
            <GraduationCap aria-hidden="true" className="h-5 w-5" />
          </span>
          Collegy
        </Link>
        <Link
          href="/colleges"
          className="inline-flex h-10 items-center gap-2 rounded-md border border-[var(--border-default)] px-3 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--border-focus)]"
        >
          <Search aria-hidden="true" className="h-4 w-4" />
          Browse colleges
        </Link>
      </nav>
    </header>
  );
}
