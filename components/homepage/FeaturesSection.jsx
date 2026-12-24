import Link from "next/link";
import Reveal from "./Reveal";

const BAR_HEIGHTS = [38, 55, 46, 78, 62, 92, 68];

export default function FeaturesSection() {
  return (
    <section className="bg-yellow-50/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-yellow-200/80 px-3.5 py-1 text-xs font-bold tracking-wide text-zinc-900 uppercase">
              Why BattiAlert
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              Everything you need to stay powered and save smartly
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              Built to alert you before the lights go out and powered by AI to
              turn confusing electricity bills into clear, smart choices.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Load Shedding Alerts */}
          <Reveal delay={60}>
            <div className="group flex h-full flex-col justify-between rounded-3xl border border-yellow-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-200/40">
              <div>
                <div className="flex items-center justify-between">
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400 text-zinc-950">
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 animate-pulse-ring rounded-2xl border-2 border-yellow-400"
                    />
                    <svg
                      className="h-6 w-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.73 21a2 2 0 01-3.46 0" />
                    </svg>
                  </div>
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-zinc-800">
                    Schedule
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-zinc-950">
                  Upcoming Load Shedding Alerts
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Get notified ahead of scheduled power cuts so you can charge
                  devices, wrap up work, and plan your routine with zero
                  surprises.
                </p>

                {/* Animated Schedule Preview */}
                <div className="mt-6 space-y-2.5 rounded-2xl border border-yellow-100 bg-yellow-50/60 p-4">
                  <div className="flex items-center justify-between text-xs font-semibold text-zinc-800">
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 animate-ping rounded-full bg-yellow-500" />
                      Next Outage Window
                    </span>
                    <span className="rounded-md bg-white px-2 py-0.5 text-zinc-900 shadow-2xs">
                      45 min left
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-yellow-200/70">
                    <div className="animate-progress-shimmer h-full w-3/4 rounded-full" />
                  </div>
                </div>
              </div>

              <Link
                href="/schedule"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-zinc-950 transition-colors group-hover:text-yellow-600"
              >
                Open Schedule
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          {/* Card 2: AI Billing Patterns */}
          <Reveal delay={120}>
            <div className="group flex h-full flex-col justify-between rounded-3xl border border-yellow-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-200/40">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400 text-zinc-950">
                    <svg
                      className="h-6 w-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 3v18h18" />
                      <path d="M7 14l4-4 4 3 5-6" />
                    </svg>
                  </div>
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-zinc-800">
                    AI Powered
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-zinc-950">
                  Identify Billing Patterns
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Our AI reads your electricity usage trends to highlight peak
                  consumption periods, unexpected spikes, and recurring monthly
                  patterns.
                </p>

                {/* Animated Mini Bar Chart */}
                <div className="mt-6 flex h-24 items-end gap-2.5 rounded-2xl border border-yellow-100 bg-yellow-50/60 px-4 pb-3 pt-5">
                  {BAR_HEIGHTS.map((height, idx) => (
                    <div
                      key={idx}
                      style={{
                        height: `${height}%`,
                        animationDelay: `${idx * 180}ms`,
                      }}
                      className={`animate-bar-pulse flex-1 rounded-t-lg ${
                        idx === 5 ? "bg-yellow-500" : "bg-yellow-300"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <Link
                href="/bill"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-zinc-950 transition-colors group-hover:text-yellow-600"
              >
                Explore Bill Insights
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          {/* Card 3: Smart Bill Scan */}
          <Reveal delay={180}>
            <div className="group flex h-full flex-col justify-between rounded-3xl border border-yellow-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-200/40">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400 text-zinc-950">
                    <svg
                      className="h-6 w-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2" />
                      <path d="M7 12h10" />
                    </svg>
                  </div>
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-zinc-800">
                    Scan
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-zinc-950">
                  Quick Bill Scanning
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Simply scan your electricity bill and let BattiAlert extract
                  units, tariffs, and charges automatically — ready for instant
                  AI breakdown.
                </p>

                {/* Animated Laser Scan Preview */}
                <div className="relative mt-6 h-24 overflow-hidden rounded-2xl border border-yellow-200 bg-white p-4">
                  <div className="space-y-2.5">
                    <div className="h-2.5 w-1/3 rounded-full bg-zinc-200" />
                    <div className="h-2 w-2/3 rounded-full bg-zinc-100" />
                    <div className="h-2 w-1/2 rounded-full bg-zinc-100" />
                    <div className="h-2 w-3/4 rounded-full bg-yellow-200/80" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="animate-scan-line absolute left-2 right-2 h-0.5 rounded-full bg-yellow-400 shadow-[0_0_12px_3px_rgba(250,204,21,0.65)]"
                  />
                </div>
              </div>

              <Link
                href="/scan"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-zinc-950 transition-colors group-hover:text-yellow-600"
              >
                Scan Your Bill
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          {/* Card 4: Smart Choices */}
          <Reveal delay={240}>
            <div className="group flex h-full flex-col justify-between rounded-3xl border border-yellow-200 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-200/40">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-yellow-400 text-zinc-950">
                    <svg
                      className="h-6 w-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M9 18h6M10 22h4M12 2a7 7 0 00-4 12.7c.6.5 1 1.2 1 2v.3h6v-.3c0-.8.4-1.5 1-2A7 7 0 0012 2z" />
                    </svg>
                  </div>
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-semibold text-zinc-800">
                    AI Advisor
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-zinc-950">
                  Make Smarter Energy Choices
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Combine upcoming load-shedding schedules with your billing
                  history to get clear, practical recommendations tailored to
                  your usage.
                </p>

                {/* Animated Recommendation List */}
                <div className="mt-6 space-y-2 rounded-2xl border border-yellow-100 bg-yellow-50/60 p-4">
                  {[
                    "Run heavy appliances off-peak",
                    "Prepare backups before outage window",
                    "Spot hidden billing slab jumps early",
                  ].map((tip) => (
                    <div
                      key={tip}
                      className="flex items-center gap-2.5 text-xs font-semibold text-zinc-800"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow-400 text-zinc-950">
                        ✓
                      </span>
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/bill"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-zinc-950 transition-colors group-hover:text-yellow-600"
              >
                See AI Recommendations
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
