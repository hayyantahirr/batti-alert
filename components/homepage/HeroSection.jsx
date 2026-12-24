"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { KARACHI_AREAS } from "@/dataset/schedule/area";
import {
  DEFAULT_APPLIANCES,
  TARIFF_FEES,
  UNPROTECTED_SLABS,
} from "@/dataset/bill/appliances";

const PREVIEW_CARDS = [
  {
    badge: "Schedule & Countdown",
    meta: "North Nazimabad Block 1 · NN-F01",
    title: "2:00 PM – 4:00 PM & 9:00 PM – 11:00 PM",
    detail: "Mon, Wed & Fri · 4 hrs/day with live countdown & Google Calendar",
    progress: 68,
    progressLabel: "Day / Night Timeline Active",
    aiLabel: "Smart Tip",
    tip: "Charge UPS, phones, and laptops before 1:30 PM to stay covered through the afternoon outage window.",
    href: "/schedule",
    cta: "Open Schedule",
  },
  {
    badge: "Tariff A-1 Estimator",
    meta: "K-Electric / NEPRA Slabs",
    title: `PKR ${UNPROTECTED_SLABS[0].rate} – ${UNPROTECTED_SLABS[UNPROTECTED_SLABS.length - 1].rate} / unit`,
    detail: `${DEFAULT_APPLIANCES.length} appliances + custom builder · 18% GST & 1.5% duty included`,
    progress: 76,
    progressLabel: "Protected ≤200 u vs Unprotected",
    aiLabel: "Smart Insight",
    tip: `Includes FC Surcharge Rs. ${TARIFF_FEES.fcSurchargePerUnit}/u, avg FCA Rs. ${TARIFF_FEES.fcaPerUnit}/u, QTA Rs. ${TARIFF_FEES.qtaPerUnit}/u & Rs. ${TARIFF_FEES.tvFee} TV fee.`,
    href: "/bill",
    cta: "Estimate Bill",
  },
  {
    badge: "Gemini AI Bill Scan",
    meta: "Roman Urdu Remarks & Tips",
    title: "Front-Side Bill Photo → Instant Analysis",
    detail: "Upload or take a camera photo & compare against your /bill estimate",
    progress: 92,
    progressLabel: "Camera + File Upload Ready",
    aiLabel: "Roman Urdu AI",
    tip: "“Aapka bill is mahine zyada aaya hai kyunki units 300 se upar chale gaye aur fuel adjustment charge shamil hai.”",
    href: "/scan",
    cta: "Scan Your Bill",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PREVIEW_CARDS.length);
    }, 4800);
    return () => clearInterval(timer);
  }, []);

  const active = PREVIEW_CARDS[activeIndex];

  return (
    <section className="relative overflow-hidden bg-white">
      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-12 lg:gap-10 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-7">
        

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
            Stay Ahead of Power Cuts.{" "}
            <span className="relative inline-block">
              <span className="relative z-10">Outsmart Your Bill.</span>
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 right-0 -z-0 h-3.5 rounded-sm bg-yellow-400/85 sm:bottom-1.5 sm:h-4"
              />
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-lg">
            Track scheduled Karachi outages with a live countdown and Google
            Calendar sync, estimate your monthly bill with real K-Electric /
            NEPRA Tariff A-1 slabs and taxes, and scan your bill with Gemini AI
            for clear tips in Roman Urdu.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="/schedule"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3.5 text-sm font-bold text-yellow-400 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800 hover:shadow-md"
            >
              Check Schedule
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
              href="/bill"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow-400 px-6 py-3.5 text-sm font-bold text-zinc-950 shadow-sm shadow-yellow-300/70 transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-300"
            >
              Estimate Bill
            </Link>

            <Link
              href="/scan"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white px-6 py-3.5 text-sm font-bold text-zinc-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-yellow-400 hover:bg-yellow-50"
            >
              Scan Bill (AI)
            </Link>
          </div>

          {/* Accurate Platform Metrics */}
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4 border-t border-yellow-200/80 pt-6">
            <div>
              <p className="text-xl font-extrabold text-zinc-950 sm:text-2xl">
                {KARACHI_AREAS.length} Areas
              </p>
              <p className="text-xs font-medium text-zinc-500">
                Across 5 Karachi districts
              </p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-zinc-950 sm:text-2xl">
                {DEFAULT_APPLIANCES.length}+ Items
              </p>
              <p className="text-xs font-medium text-zinc-500">
                Preset &amp; custom appliances
              </p>
            </div>
            <div>
              <p className="text-xl font-extrabold text-zinc-950 sm:text-2xl">
                Gemini AI
              </p>
              <p className="text-xs font-medium text-zinc-500">
                Roman Urdu bill scan
              </p>
            </div>
          </div>
        </div>

        {/* Right Interactive Feature Preview Card */}
        <div className="relative lg:col-span-5">
          <div className="animate-float-slow relative mx-auto max-w-md rounded-3xl border-2 border-yellow-300 bg-white p-6 shadow-xl shadow-yellow-200/60">
            {/* Top Status Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-zinc-950 px-3 py-1 text-[11px] font-bold text-yellow-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-yellow-400" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-400" />
                </span>
                {active.badge}
              </span>
              <span className="text-[11px] font-semibold text-zinc-500">
                {active.meta}
              </span>
            </div>

            {/* Active Feature Highlight */}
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
              <div className="min-w-0">
                <h2 className="text-lg font-extrabold leading-snug text-zinc-950">
                  {active.title}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600 sm:text-sm">
                  {active.detail}
                </p>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-6">
              <div className="mb-1.5 flex items-center justify-between text-xs font-semibold text-zinc-500">
                <span>{active.progressLabel}</span>
                <span className="text-zinc-950">{active.progress}%</span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-yellow-100">
                <div
                  className="animate-progress-shimmer h-full rounded-full transition-all duration-700 ease-out"
                  style={{ width: `${active.progress}%` }}
                />
              </div>
            </div>

            {/* AI Tip Strip */}
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-yellow-200 bg-yellow-50 p-3.5">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-yellow-400">
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="text-[10px] font-bold tracking-wide text-zinc-500 uppercase">
                  {active.aiLabel}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed font-medium text-zinc-800">
                  {active.tip}
                </p>
              </div>
            </div>

            {/* Card Footer: Slide Indicators + Quick Link */}
            <div className="mt-5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                {PREVIEW_CARDS.map((item, idx) => (
                  <button
                    key={item.badge}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Preview ${item.badge}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? "w-7 bg-zinc-950"
                        : "w-2 bg-yellow-300 hover:bg-yellow-400"
                    }`}
                  />
                ))}
              </div>
              <Link
                href={active.href}
                className="text-xs font-extrabold text-zinc-950 underline decoration-yellow-400 decoration-2 underline-offset-4 transition-colors hover:text-yellow-600"
              >
                {active.cta} →
              </Link>
            </div>
          </div>

          {/* Floating Badge */}
          <div className="mt-4 flex justify-center sm:mt-0 sm:block">
            <div className="inline-flex items-center gap-2 rounded-2xl border border-yellow-300 bg-zinc-950 px-3.5 py-2 text-xs font-bold text-white shadow-lg shadow-zinc-300/50 sm:absolute sm:-bottom-5 sm:-left-6">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-yellow-400 text-[10px] font-black text-zinc-950">
                ✓
              </span>
              API key server-side · LocalStorage saved
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
