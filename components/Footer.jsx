import Link from "next/link";

const FOOTER_LINKS = [
  { label: "Home", href: "/" },
  { label: "Schedule", href: "/schedule" },
  { label: "Bill", href: "/bill" },
  { label: "Scan", href: "/scan" },
];

export default function Footer() {
  return (
    <footer className="border-t border-yellow-300/60 bg-zinc-950 text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          {/* Brand */}
          <div className="flex flex-col gap-2.5">
            <Link href="/" className="group flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-yellow-400 text-zinc-950 shadow-sm transition-transform duration-200 group-hover:scale-105">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                </svg>
              </span>
              <span className="text-lg font-extrabold tracking-tight text-white">
                Batti<span className="text-yellow-400">Alert</span>
              </span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              Karachi load-shedding schedules, NEPRA / K-Electric Tariff A-1
              bill estimation, and Gemini AI bill scanning in Roman Urdu.
            </p>
          </div>

          {/* Navigation */}
          <nav
            className="flex flex-wrap items-center gap-2"
            aria-label="Footer navigation"
          >
            {FOOTER_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-zinc-800 bg-zinc-900 px-4 py-2 text-xs font-bold text-zinc-200 transition-all hover:border-yellow-400 hover:bg-yellow-400 hover:text-zinc-950 sm:text-sm"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-zinc-800 pt-6 text-xs text-zinc-400 sm:flex-row sm:items-center">
          <p>© 2026 BattiAlert. Built for smarter electricity choices.</p>
          <p className="inline-flex items-center gap-2 font-semibold text-zinc-300">
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            18 Karachi Areas · Tariff A-1 Slabs · Gemini AI
          </p>
        </div>
      </div>
    </footer>
  );
}
