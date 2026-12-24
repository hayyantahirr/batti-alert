import Link from "next/link";
import Reveal from "./Reveal";

export default function CtaSection() {
  return (
    <section className="bg-white pb-20 pt-10 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-yellow-300 bg-yellow-400 px-6 py-12 text-center shadow-xl shadow-yellow-200/60 sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="bg-dot-pattern pointer-events-none absolute inset-0 opacity-45"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/35 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/35 blur-2xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-yellow-400 shadow-sm">
                <svg
                  className="h-6 w-6 animate-glow-bolt"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                </svg>
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                Ready to plan around outages &amp; lower your next bill?
              </h2>
              <p className="mt-3 text-base font-medium text-zinc-900/80">
                Start by checking your Karachi area&apos;s load-shedding
                schedule, estimating with real Tariff A-1 rates, or scanning
                your latest bill with Gemini AI.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/schedule"
                  className="inline-flex w-full items-center justify-center rounded-full bg-zinc-950 px-7 py-3.5 text-sm font-bold text-yellow-400 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 sm:w-auto"
                >
                  Check Schedule
                </Link>
                <Link
                  href="/bill"
                  className="inline-flex w-full items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-bold text-zinc-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-50 sm:w-auto"
                >
                  Estimate Bill
                </Link>
                <Link
                  href="/scan"
                  className="inline-flex w-full items-center justify-center rounded-full border-2 border-zinc-950/20 bg-white/60 px-7 py-3.5 text-sm font-bold text-zinc-950 transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-950 hover:bg-white sm:w-auto"
                >
                  Scan with AI
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
