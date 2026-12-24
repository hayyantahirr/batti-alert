import Link from "next/link";
import Reveal from "./Reveal";

export default function CtaSection() {
  return (
    <section className="bg-white pb-20 pt-4 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-yellow-400 px-6 py-12 text-center shadow-xl shadow-yellow-200/70 sm:px-12 sm:py-16">
            {/* Decorative soft white circles */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/30 blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/30 blur-2xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-yellow-500 shadow-sm">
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
                Ready to stay one step ahead of every power cut?
              </h2>
              <p className="mt-3 text-base text-zinc-900/80">
                Check upcoming load-shedding schedules or scan your latest bill
                to unlock AI-powered insights with BattiAlert.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Link
                  href="/schedule"
                  className="inline-flex w-full items-center justify-center rounded-full bg-zinc-950 px-7 py-3.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 sm:w-auto"
                >
                  Check Schedule
                </Link>
                <Link
                  href="/scan"
                  className="inline-flex w-full items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-bold text-zinc-950 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-50 sm:w-auto"
                >
                  Scan a Bill
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
