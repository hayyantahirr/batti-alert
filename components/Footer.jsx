import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Schedule", href: "/schedule" },
  { label: "Bill", href: "/bill" },
  { label: "Scan", href: "/scan" },
];

export default function Footer() {
  return (
    <footer className="border-t border-yellow-200 bg-yellow-50/60">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          {/* Brand */}
          <div className="flex flex-col gap-2">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-yellow-400 text-zinc-950 shadow-xs">
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                </svg>
              </span>
              <span className="text-base font-bold tracking-tight text-zinc-950">
                Batti<span className="text-yellow-500">Alert</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm text-zinc-600">
              Load-shedding alerts and AI-powered billing insights to help you
              make smarter energy choices.
            </p>
          </div>

          {/* Navigation */}
          <nav
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
            aria-label="Footer navigation"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-zinc-700 transition-colors hover:text-yellow-600"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-yellow-200/80 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>© 2026 BattiAlert. All rights reserved.</p>
          <p className="inline-flex items-center gap-1.5 font-medium text-zinc-600">
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            Smart alerts · AI billing analysis
          </p>
        </div>
      </div>
    </footer>
  );
}
