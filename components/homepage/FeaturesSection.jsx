import Link from "next/link";
import Reveal from "./Reveal";
import { KARACHI_AREAS } from "@/dataset/schedule/area";
import {
  DEFAULT_APPLIANCES,
  PROTECTED_SLABS,
  TARIFF_FEES,
  UNPROTECTED_SLABS,
} from "@/dataset/bill/appliances";

const BAR_HEIGHTS = [32, 46, 58, 68, 76, 86, 96];

export default function FeaturesSection() {
  return (
    <section className="bg-yellow-50/45 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-yellow-300 bg-yellow-100 px-3.5 py-1 text-xs font-bold tracking-wide text-zinc-900 uppercase">
              Core Platform Features
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              Built around real Karachi outages &amp; Tariff A-1 billing
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              Every tool in BattiAlert shares one goal — helping you plan around
              power cuts and understand every rupee on your electricity bill.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Karachi Schedule & Countdown */}
          <Reveal delay={60}>
            <div className="group flex h-full flex-col justify-between rounded-3xl border border-yellow-200 bg-white p-7 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-200/40">
              <div>
                <div className="flex items-center justify-between">
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-yellow-400">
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
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                  </div>
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-zinc-900">
                    {KARACHI_AREAS.length} Areas
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-zinc-950">
                  Karachi Schedule, Countdown &amp; Calendar
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Search {KARACHI_AREAS.length} Karachi areas (North Nazimabad,
                  Gulshan-e-Iqbal, Jauhar, FB Area, PECHS, Clifton, DHA &amp;
                  more). Pick any date within 7 days, view the shaded Day/Night
                  24-hour timeline, watch the live countdown, and export to
                  Google Calendar.
                </p>

                {/* Real Day/Night Mini Timeline Preview */}
                <div className="mt-6 rounded-2xl border border-yellow-200 bg-yellow-50/50 p-4">
                  <div className="mb-2 flex items-center justify-between text-[11px] font-bold text-zinc-700">
                    <span>Sample: 2–4 PM &amp; 9–11 PM</span>
                    <span className="rounded-full bg-zinc-950 px-2 py-0.5 text-[10px] text-yellow-400">
                      Live Countdown
                    </span>
                  </div>
                  <div className="relative flex h-6 w-full overflow-hidden rounded-lg border border-zinc-200 bg-white">
                    <div className="h-full w-1/4 bg-slate-200/70" />
                    <div className="relative h-full w-1/2 bg-white">
                      <div className="absolute bottom-1 top-1 left-[66%] w-[16%] rounded bg-yellow-400 ring-1 ring-yellow-500/40" />
                    </div>
                    <div className="relative h-full w-1/4 bg-slate-200/70">
                      <div className="absolute bottom-1 top-1 left-[50%] w-[33%] rounded bg-zinc-950" />
                    </div>
                  </div>
                  <div className="mt-1.5 flex justify-between text-[10px] font-semibold text-zinc-500">
                    <span>12 AM</span>
                    <span>6 AM</span>
                    <span>12 PM</span>
                    <span>6 PM</span>
                    <span>12 AM</span>
                  </div>
                </div>
              </div>

              <Link
                href="/schedule"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-zinc-950 transition-colors group-hover:text-yellow-600"
              >
                Open Schedule
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          {/* Card 2: Real Tariff A-1 Bill Estimator */}
          <Reveal delay={120}>
            <div className="group flex h-full flex-col justify-between rounded-3xl border border-yellow-200 bg-white p-7 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-200/40">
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
                  <span className="rounded-full bg-zinc-950 px-3 py-1 text-xs font-bold text-yellow-400">
                    Tariff A-1
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-zinc-950">
                  Real Slab &amp; Tax Bill Estimator
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Choose from {DEFAULT_APPLIANCES.length} preset appliances or
                  add custom ones with your own watts, quantity, hours/day, and
                  days/month. Calculates Protected (Rs.{" "}
                  {PROTECTED_SLABS[0].rate}–{PROTECTED_SLABS[1].rate}) and
                  Unprotected (Rs. {UNPROTECTED_SLABS[0].rate}–
                  {UNPROTECTED_SLABS[UNPROTECTED_SLABS.length - 1].rate}) slabs
                  with full taxes.
                </p>

                {/* Animated Slab Chart */}
                <div className="mt-6 rounded-2xl border border-yellow-200 bg-yellow-50/50 px-4 pb-3 pt-4">
                  <div className="flex h-16 items-end gap-2">
                    {BAR_HEIGHTS.map((height, idx) => (
                      <div
                        key={idx}
                        style={{
                          height: `${height}%`,
                          animationDelay: `${idx * 160}ms`,
                        }}
                        className={`animate-bar-pulse flex-1 rounded-t-md ${
                          idx >= 5
                            ? "bg-zinc-950"
                            : idx >= 3
                            ? "bg-yellow-500"
                            : "bg-yellow-300"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-[10px] font-bold text-zinc-600">
                    Includes FC Rs. {TARIFF_FEES.fcSurchargePerUnit}/u · FCA Rs.{" "}
                    {TARIFF_FEES.fcaPerUnit}/u · QTA Rs.{" "}
                    {TARIFF_FEES.qtaPerUnit}/u · 1.5% Duty · 18% GST · Rs.{" "}
                    {TARIFF_FEES.tvFee} TV Fee
                  </p>
                </div>
              </div>

              <Link
                href="/bill"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-zinc-950 transition-colors group-hover:text-yellow-600"
              >
                Open Bill Estimator
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          {/* Card 3: Gemini AI Bill Scanner */}
          <Reveal delay={180}>
            <div className="group flex h-full flex-col justify-between rounded-3xl border border-yellow-200 bg-white p-7 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-200/40">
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
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-zinc-900">
                    Gemini AI
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-zinc-950">
                  Bill Scanning in Roman Urdu
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Upload or capture the front side of your electricity bill
                  using your camera. Gemini AI reads units, dues, taxes, and
                  adjustments securely server-side — then explains why your bill
                  is high or low in easy Roman Urdu.
                </p>

                {/* Animated Laser Scan Preview */}
                <div className="relative mt-6 h-24 overflow-hidden rounded-2xl border border-yellow-200 bg-white p-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="h-2.5 w-1/3 rounded-full bg-zinc-200" />
                      <div className="h-2.5 w-16 rounded-full bg-yellow-300" />
                    </div>
                    <div className="h-2 w-2/3 rounded-full bg-zinc-100" />
                    <div className="h-2 w-1/2 rounded-full bg-zinc-100" />
                    <div className="h-2 w-3/4 rounded-full bg-yellow-200/80" />
                  </div>
                  <div
                    aria-hidden="true"
                    className="animate-scan-line absolute left-2 right-2 h-0.5 rounded-full bg-yellow-400 shadow-[0_0_12px_3px_rgba(250,204,21,0.7)]"
                  />
                </div>
              </div>

              <Link
                href="/scan"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-zinc-950 transition-colors group-hover:text-yellow-600"
              >
                Scan Your Bill
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          {/* Card 4: Estimated vs Actual Comparison */}
          <Reveal delay={240}>
            <div className="group flex h-full flex-col justify-between rounded-3xl border border-yellow-200 bg-white p-7 shadow-2xs transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-lg hover:shadow-yellow-200/40">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-yellow-400">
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
                      <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
                    </svg>
                  </div>
                  <span className="rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-zinc-900">
                    AI Compare
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-extrabold text-zinc-950">
                  Compare Estimated vs Actual Bill
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Pull your saved estimate and appliance list directly from the
                  Bill page into Scan. Gemini AI spots unit differences, slab
                  jumps, or extra charges and gives actionable Roman Urdu steps
                  to cut costs.
                </p>

                {/* Comparison Checklist */}
                <div className="mt-6 space-y-2 rounded-2xl border border-yellow-200 bg-yellow-50/50 p-4">
                  {[
                    "Auto-loads saved bill & appliances from localStorage",
                    "Shows PKR & kWh difference side-by-side",
                    "Protected vs Unprotected & ATL Filer toggles",
                  ].map((tip) => (
                    <div
                      key={tip}
                      className="flex items-center gap-2.5 text-xs font-semibold text-zinc-800"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-yellow-400 text-[10px] font-black text-zinc-950">
                        ✓
                      </span>
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href="/scan"
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-zinc-950 transition-colors group-hover:text-yellow-600"
              >
                Try Bill Comparison
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
