"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const ALERTS = [
  {
    status: "Upcoming Alert",
    area: "Area Feed · Zone A",
    window: "Load shedding starts in 45 min",
    detail: "Expected duration: 1 hr 00 min",
    progress: 72,
    tip: "AI Tip: Charge devices now before peak outage window.",
  },
  {
    status: "AI Billing Pattern",
    area: "Monthly Trend",
    window: "Evening spike detected (6 PM – 10 PM)",
    detail: "18% higher than your usual average",
    progress: 58,
    tip: "AI Tip: Shift heavy appliances after 10 PM to lower your bill.",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % ALERTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const active = ALERTS[activeIndex];

  return (
    <section className="relative overflow-hidden bg-white">
      {/* Soft yellow ambient shapes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-[460px] w-[460px] rounded-full bg-yellow-300/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[320px] w-[320px] rounded-full bg-yellow-200/40 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-100/80 px-3.5 py-1.5 text-xs font-semibold text-zinc-900">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-500 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-yellow-500" />
            </span>
            Real-time Load Shedding Alerts + AI Insights
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
            Stay Ahead of Power Cuts.{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Outsmart Your Bill.</span>
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 right-0 -z-0 h-3.5 rounded-sm bg-yellow-300/80 sm:bottom-1.5 sm:h-4"
              />
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            BattiAlert notifies you before load shedding hits your area and uses
            AI to uncover your electricity billing patterns — helping you plan
            your day and make smarter energy choices.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/schedule"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-yellow-400 px-6 py-3.5 text-sm font-bold text-zinc-950 shadow-sm shadow-yellow-300/70 transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-300 hover:shadow-md"
            >
              View Schedule
              <svg
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>

            <Link
              href="/scan"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-6 py-3.5 text-sm font-semibold text-zinc-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-yellow-400 hover:bg-yellow-50"
            >
              Scan a Bill
            </Link>
          </div>

          {/* Quick Trust Highlights */}
          <div className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-yellow-200/80 pt-6">
            <div>
              <p className="text-lg font-bold text-zinc-950 sm:text-xl">Live</p>
              <p className="text-xs text-zinc-500">Outage Alerts</p>
            </div>
            <div>
              <p className="text-lg font-bold text-zinc-950 sm:text-xl">AI</p>
              <p className="text-xs text-zinc-500">Billing Patterns</p>
            </div>
            <div>
              <p className="text-lg font-bold text-zinc-950 sm:text-xl">Smart</p>
              <p className="text-xs text-zinc-500">Energy Choices</p>
            </div>
          </div>
        </div>

        {/* Right Animated Preview Card */}
        <div className="relative lg:col-span-5">
          {/* Floating badge top-right */}
          <div className="animate-float-slow relative mx-auto max-w-md rounded-3xl border border-yellow-300/90 bg-white p-6 shadow-xl shadow-yellow-200/50">
            {/* Top Status Bar */}
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-yellow-100 px-3 py-1 text-xs font-bold text-zinc-900">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-yellow-500" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-500" />
                </span>
                {active.status}
              </span>
              <span className="text-xs font-medium text-zinc-500">
                {active.area}
              </span>
            </div>

            {/* Main Animated Alert Info */}
            <div className="mt-6 flex items-start gap-4">
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-yellow-400 text-zinc-950 shadow-sm">
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-pulse-ring rounded-2xl border-2 border-yellow-400"
                />
                <svg
                  className="h-6 w-6 animate-glow-bolt"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                </svg>
              </div>
              <div>
                <h2 className="text-lg font-bold leading-snug text-zinc-950">
                  {active.window}
                </h2>
                <p className="mt-1 text-sm text-zinc-500">{active.detail}</p>
              </div>
            </div>

            {/* Shimmer Progress Bar */}
            <div className="mt-6">
              <div className="mb-1.5 flex items-center justify-between text-xs font-medium text-zinc-500">
                <span>Alert readiness</span>
                <span className="text-zinc-900">{active.progress}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-yellow-100">
                <div
                  className="animate-progress-shimmer h-full rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${active.progress}%` }}
                />
              </div>
            </div>

            {/* AI Insight Strip */}
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-yellow-200 bg-yellow-50 p-3.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-yellow-400 text-xs font-black text-zinc-950">
                AI
              </span>
              <p className="text-xs leading-relaxed font-medium text-zinc-800">
                {active.tip}
              </p>
            </div>

            {/* Slide Indicators */}
            <div className="mt-5 flex items-center justify-center gap-2">
              {ALERTS.map((item, idx) => (
                <button
                  key={item.status}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Show ${item.status}`}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeIndex
                      ? "w-7 bg-yellow-400"
                      : "w-2 bg-zinc-200 hover:bg-yellow-200"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Subtle floating chip */}
          <div className="mt-4 flex justify-center sm:mt-0 sm:block">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-yellow-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 shadow-lg shadow-yellow-200/40 sm:absolute sm:-bottom-5 sm:-left-6">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-yellow-300 text-zinc-950">
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                  <path d="M22 4L12 14.01l-3-3" />
                </svg>
              </span>
              Pattern spotted · Smart plan ready
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
