"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { KARACHI_AREAS } from "@/dataset/schedule/area";
import { LOAD_SHEDDING_SCHEDULE } from "@/dataset/schedule/loadSheddingScedule";

const QUICK_PICKS = [
  "north-nazimabad-block-1",
  "north-nazimabad-block-2",
  "gulshan-e-iqbal-block-4",
  "pechs-block-2",
];

const HOUR_MARKS = [0, 4, 8, 12, 16, 20, 24];

function formatHourMark(hour) {
  if (hour === 0 || hour === 24) return "12a";
  if (hour === 12) return "12p";
  return hour < 12 ? `${hour}a` : `${hour - 12}p`;
}

function getCategoryStyle(category) {
  if (category.includes("High")) {
    return "border-yellow-500 bg-yellow-400 text-zinc-950";
  }
  if (category.includes("Medium")) {
    return "border-yellow-300 bg-yellow-200 text-zinc-900";
  }
  return "border-yellow-200 bg-yellow-50 text-zinc-800";
}

export default function ScheduleViewer() {
  const [selectedAreaId, setSelectedAreaId] = useState(
    KARACHI_AREAS[0].id
  );
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (dropdownOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [dropdownOpen]);

  const filteredAreas = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return KARACHI_AREAS;
    return KARACHI_AREAS.filter(
      (area) =>
        area.name.toLowerCase().includes(q) ||
        area.zone.toLowerCase().includes(q) ||
        area.feeder.toLowerCase().includes(q)
    );
  }, [query]);

  const selectedArea = useMemo(
    () =>
      KARACHI_AREAS.find((area) => area.id === selectedAreaId) ||
      KARACHI_AREAS[0],
    [selectedAreaId]
  );

  const schedule = LOAD_SHEDDING_SCHEDULE[selectedArea.id];
  const daytimeSlots = schedule.slots.filter((s) => s.period === "Daytime");
  const eveningSlots = schedule.slots.filter((s) => s.period !== "Daytime");

  function handleSelect(areaId) {
    setSelectedAreaId(areaId);
    setDropdownOpen(false);
    setQuery("");
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page Header */}
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-100 px-3.5 py-1 text-xs font-bold tracking-wide text-zinc-900 uppercase">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-500" />
          </span>
          Karachi Load Shedding Schedule
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
          Check outage timings for your area
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
          Select your Karachi area from the dropdown below to view upcoming
          daytime and evening load-shedding windows.
        </p>
      </div>

      {/* Interactive Dropdown Card */}
      <div className="mt-8 rounded-3xl border border-yellow-200 bg-yellow-50/50 p-5 sm:p-6">
        <label
          htmlFor="area-selector-btn"
          className="mb-2 block text-xs font-bold tracking-wide text-zinc-700 uppercase"
        >
          Select Karachi Area
        </label>

        <div ref={containerRef} className="relative">
          <button
            id="area-selector-btn"
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            aria-expanded={dropdownOpen}
            aria-haspopup="listbox"
            className="flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-yellow-300 bg-white px-4 py-3.5 text-left shadow-sm transition-all duration-200 hover:border-yellow-400 focus:border-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-200/60"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-400 text-zinc-950">
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="truncate text-base font-bold text-zinc-950">
                  {selectedArea.name}
                </p>
                <p className="truncate text-xs text-zinc-500">
                  {selectedArea.zone} · Feeder {selectedArea.feeder}
                </p>
              </div>
            </div>

            <svg
              className={`h-5 w-5 shrink-0 text-zinc-700 transition-transform duration-200 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>

          {/* Dropdown Menu */}
          {dropdownOpen && (
            <div
              role="listbox"
              aria-label="Karachi Areas"
              className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-2xl border border-yellow-300 bg-white shadow-xl shadow-yellow-200/50"
            >
              {/* Search Box */}
              <div className="border-b border-yellow-100 bg-yellow-50/60 p-3">
                <div className="relative">
                  <svg
                    className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <path d="M21 21l-4.35-4.35" />
                  </svg>
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search area (e.g. North Nazimabad, Block 2, Gulshan)..."
                    className="w-full rounded-xl border border-yellow-200 bg-white py-2.5 pl-9 pr-9 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-200"
                  />
                  {query && (
                    <button
                      type="button"
                      onClick={() => setQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md px-1.5 py-0.5 text-xs font-semibold text-zinc-500 hover:bg-yellow-100 hover:text-zinc-900"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              {/* Option List */}
              <ul className="max-h-72 overflow-y-auto p-1.5">
                {filteredAreas.length === 0 ? (
                  <li className="px-4 py-6 text-center text-sm text-zinc-500">
                    No Karachi area matched{" "}
                    <span className="font-semibold text-zinc-800">
                      &ldquo;{query}&rdquo;
                    </span>
                  </li>
                ) : (
                  filteredAreas.map((area) => {
                    const isSelected = area.id === selectedArea.id;
                    return (
                      <li key={area.id}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => handleSelect(area.id)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                            isSelected
                              ? "bg-yellow-400 text-zinc-950"
                              : "text-zinc-800 hover:bg-yellow-100/70"
                          }`}
                        >
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold">
                              {area.name}
                            </p>
                            <p
                              className={`truncate text-xs ${
                                isSelected ? "text-zinc-900/80" : "text-zinc-500"
                              }`}
                            >
                              {area.zone} · {area.feeder}
                            </p>
                          </div>
                          {isSelected ? (
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-black text-zinc-950">
                              ✓
                            </span>
                          ) : (
                            <span className="shrink-0 rounded-full bg-yellow-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-700">
                              {LOAD_SHEDDING_SCHEDULE[area.id].totalHoursPerDay}
                            </span>
                          )}
                        </button>
                      </li>
                    );
                  })
                )}
              </ul>
            </div>
          )}
        </div>

        {/* Quick-Pick Area Chips */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-zinc-500">
            Quick picks:
          </span>
          {QUICK_PICKS.map((id) => {
            const area = KARACHI_AREAS.find((a) => a.id === id);
            if (!area) return null;
            const active = area.id === selectedArea.id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition-all duration-150 ${
                  active
                    ? "bg-yellow-400 text-zinc-950 shadow-2xs"
                    : "border border-yellow-200 bg-white text-zinc-700 hover:border-yellow-400 hover:bg-yellow-100/70"
                }`}
              >
                {area.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Area Schedule Panel */}
      <div
        key={selectedArea.id}
        className="mt-8 rounded-3xl border border-yellow-200 bg-white p-6 shadow-lg shadow-yellow-100/70 sm:p-8"
      >
        {/* Area Header Summary */}
        <div className="flex flex-col justify-between gap-4 border-b border-yellow-100 pb-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full border px-3 py-0.5 text-xs font-bold ${getCategoryStyle(
                  schedule.category
                )}`}
              >
                {schedule.category}
              </span>
              <span className="rounded-full bg-zinc-100 px-3 py-0.5 text-xs font-semibold text-zinc-700">
                Feeder {selectedArea.feeder}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-950">
              {selectedArea.name}
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              {selectedArea.zone} · {schedule.days}
            </p>
          </div>

          <div className="flex items-center gap-3 rounded-2xl border border-yellow-200 bg-yellow-50 px-5 py-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-yellow-400 text-zinc-950">
              <svg
                className="h-5 w-5 animate-glow-bolt"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
              </svg>
            </span>
            <div>
              <p className="text-[11px] font-bold tracking-wide text-zinc-500 uppercase">
                Total Outage / Day
              </p>
              <p className="text-xl font-extrabold text-zinc-950">
                {schedule.totalHoursPerDay}
              </p>
            </div>
          </div>
        </div>

        {/* 24-Hour Visual Timeline Strip */}
        <div className="mt-6">
          <div className="mb-2 flex items-center justify-between text-xs font-semibold text-zinc-600">
            <span>24-Hour Outage Timeline</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-yellow-400" />
              Scheduled cut
            </span>
          </div>
          <div className="relative h-8 w-full overflow-hidden rounded-xl border border-yellow-200 bg-yellow-50/70">
            {schedule.slots.map((slot) => {
              const left = (slot.startHour / 24) * 100;
              const width = ((slot.endHour - slot.startHour) / 24) * 100;
              return (
                <div
                  key={`${slot.label}-${slot.time}`}
                  title={`${slot.label}: ${slot.time}`}
                  style={{ left: `${left}%`, width: `${width}%` }}
                  className="animate-progress-shimmer absolute bottom-1 top-1 rounded-lg border border-yellow-500/40 shadow-2xs"
                />
              );
            })}
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] font-medium text-zinc-400">
            {HOUR_MARKS.map((mark) => (
              <span key={mark}>{formatHourMark(mark)}</span>
            ))}
          </div>
        </div>

        {/* Daytime Timings */}
        <div className="mt-8">
          <h3 className="flex items-center gap-2 text-sm font-bold tracking-wide text-zinc-900 uppercase">
            <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
            Daytime Load Shedding Timings
          </h3>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {daytimeSlots.map((slot) => (
              <div
                key={slot.time}
                className="flex items-center justify-between gap-4 rounded-2xl border border-yellow-300 bg-yellow-50/80 p-4 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <span className="inline-block rounded-full bg-yellow-400 px-2.5 py-0.5 text-[11px] font-bold text-zinc-950">
                    {slot.label}
                  </span>
                  <p className="mt-2 text-lg font-extrabold text-zinc-950">
                    {slot.time}
                  </p>
                </div>
                <span className="shrink-0 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-zinc-800 shadow-2xs">
                  {slot.duration}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Evening / Night Timings (when present) */}
        {eveningSlots.length > 0 && (
          <div className="mt-7">
            <h3 className="flex items-center gap-2 text-sm font-bold tracking-wide text-zinc-700 uppercase">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
              Evening / Night Timings
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {eveningSlots.map((slot) => (
                <div
                  key={slot.time}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-zinc-50/80 p-4"
                >
                  <div>
                    <span className="inline-block rounded-full bg-zinc-200 px-2.5 py-0.5 text-[11px] font-bold text-zinc-800">
                      {slot.label}
                    </span>
                    <p className="mt-2 text-lg font-extrabold text-zinc-900">
                      {slot.time}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-zinc-700 shadow-2xs">
                    {slot.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI Smart Tip */}
        <div className="mt-8 flex items-start gap-3 rounded-2xl border border-yellow-200 bg-yellow-100/70 p-4">
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-yellow-400 text-xs font-black text-zinc-950">
            AI
          </span>
          <div>
            <p className="text-xs font-bold tracking-wide text-zinc-900 uppercase">
              BattiAlert Smart Suggestion
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-zinc-800">
              {schedule.aiTip}
            </p>
          </div>
        </div>
      </div>

      {/* Subtle Disclaimer */}
      <p className="mt-4 text-center text-xs text-zinc-400">
        Sample dummy timings for Karachi areas for demonstration purposes.
      </p>
    </div>
  );
}
