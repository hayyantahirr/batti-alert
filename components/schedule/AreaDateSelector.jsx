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

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const WEEKDAY_SHORT = {
  Sunday: "Sun",
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
};

function toLocalDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseLocalDateKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function formatGCalDateTime(dateKey, hourValue) {
  const [y, m, d] = dateKey.split("-");
  const wholeHours = Math.floor(hourValue);
  const mins = Math.round((hourValue - wholeHours) * 60);
  const dateObj = new Date(Number(y), Number(m) - 1, Number(d), wholeHours, mins, 0);
  const yy = dateObj.getFullYear();
  const mm = String(dateObj.getMonth() + 1).padStart(2, "0");
  const dd = String(dateObj.getDate()).padStart(2, "0");
  const hh = String(dateObj.getHours()).padStart(2, "0");
  const mi = String(dateObj.getMinutes()).padStart(2, "0");
  return `${yy}${mm}${dd}T${hh}${mi}00`;
}

function buildGoogleCalendarUrl(area, schedule, dateKey) {
  const primarySlot = schedule.slots[0];
  const start = formatGCalDateTime(dateKey, primarySlot.startHour);
  const end = formatGCalDateTime(dateKey, primarySlot.endHour);

  const slotsSummary = schedule.slots
    .map((slot) => `• ${slot.label} (${slot.period}): ${slot.time}`)
    .join("\n");

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `Load Shedding — ${area.name}`,
    dates: `${start}/${end}`,
    ctz: "Asia/Karachi",
    location: `${area.name}, ${area.zone}, Karachi`,
    details: `Scheduled load shedding for ${area.name} (Feeder ${area.feeder}).\n\nAll outage windows today:\n${slotsSummary}\n\nBattiAlert AI Tip: ${schedule.aiTip}`,
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function AreaDateSelector({
  selectedArea,
  schedule,
  areaSaved,
  todayKey,
  selectedDateKey,
  onSelectArea,
  onSelectDate,
}) {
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

  const weekDaysStrip = useMemo(() => {
    if (!todayKey) return [];
    const base = parseLocalDateKey(todayKey);
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(base.getFullYear(), base.getMonth(), base.getDate() + i);
      const key = toLocalDateKey(d);
      const dayName = WEEKDAYS[d.getDay()];
      return {
        key,
        short: i === 0 ? "Today" : WEEKDAY_SHORT[dayName],
        dateNum: d.getDate(),
        hasOutage: schedule.activeDays.includes(dayName),
      };
    });
  }, [todayKey, schedule.activeDays]);

  const googleCalendarUrl = useMemo(() => {
    if (!selectedDateKey || !todayKey) return null;
    const from = parseLocalDateKey(todayKey);
    const to = parseLocalDateKey(selectedDateKey);
    const diffDays = Math.round(
      (to.getTime() - from.getTime()) / (24 * 60 * 60 * 1000)
    );
    const dayName = WEEKDAYS[to.getDay()];
    if (diffDays > 7 || !schedule.activeDays.includes(dayName)) return null;
    return buildGoogleCalendarUrl(selectedArea, schedule, selectedDateKey);
  }, [selectedArea, schedule, selectedDateKey, todayKey]);

  function handleAreaPick(areaId) {
    onSelectArea(areaId);
    setDropdownOpen(false);
    setQuery("");
  }

  return (
    <div className="mt-8 rounded-3xl border border-yellow-200 bg-yellow-50/50 p-5 sm:p-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Area Dropdown */}
        <div className="lg:col-span-7">
          <div className="mb-2 flex items-center justify-between gap-2">
            <label
              htmlFor="area-selector-btn"
              className="block text-xs font-bold tracking-wide text-zinc-700 uppercase"
            >
              1. Select Karachi Area
            </label>
            {areaSaved && (
              <span className="inline-flex items-center gap-1 rounded-full bg-yellow-100 px-2 py-0.5 text-[10px] font-bold text-zinc-800">
                <span className="h-1.5 w-1.5 rounded-full bg-yellow-500" />
                Saved preference
              </span>
            )}
          </div>

          <div ref={containerRef} className="relative">
            <button
              id="area-selector-btn"
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="listbox"
              className="flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-yellow-300 bg-white px-4 py-3 text-left shadow-sm transition-all duration-200 hover:border-yellow-400 focus:border-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-200/60"
            >
              <div className="flex min-w-0 items-center gap-3">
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

            {dropdownOpen && (
              <div
                role="listbox"
                aria-label="Karachi Areas"
                className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-2xl border border-yellow-300 bg-white shadow-xl shadow-yellow-200/50"
              >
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
                      placeholder="Search area (e.g. North Nazimabad, Block 2)..."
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
                            onClick={() => handleAreaPick(area.id)}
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
                                {area.zone} ·{" "}
                                {LOAD_SHEDDING_SCHEDULE[area.id].daysLabel}
                              </p>
                            </div>
                            {isSelected ? (
                              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-black text-zinc-950">
                                ✓
                              </span>
                            ) : (
                              <span className="shrink-0 rounded-full bg-yellow-100 px-2 py-0.5 text-[11px] font-semibold text-zinc-700">
                                {
                                  LOAD_SHEDDING_SCHEDULE[area.id]
                                    .totalHoursPerDay
                                }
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
        </div>

        {/* Calendar Date Picker */}
        <div className="lg:col-span-5">
          <label
            htmlFor="schedule-date-picker"
            className="mb-2 block text-xs font-bold tracking-wide text-zinc-700 uppercase"
          >
            2. Pick a Date (Calendar)
          </label>
          <div className="relative flex h-[66px] items-center rounded-2xl border-2 border-yellow-300 bg-white px-4 shadow-sm transition-all duration-200 focus-within:border-yellow-500 focus-within:ring-4 focus-within:ring-yellow-200/60 hover:border-yellow-400">
            <span className="mr-3 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-yellow-100 text-zinc-900">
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
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
            </span>
            <input
              id="schedule-date-picker"
              type="date"
              value={selectedDateKey}
              onChange={(e) => {
                if (e.target.value) onSelectDate(e.target.value);
              }}
              className="w-full cursor-pointer bg-transparent text-sm font-bold text-zinc-950 focus:outline-none sm:text-base"
            />
          </div>
        </div>
      </div>

      {/* 7-Day Interactive Strip */}
      {weekDaysStrip.length > 0 && (
        <div className="mt-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-zinc-500">
              This week&apos;s days (dot = scheduled cut)
            </span>
            {selectedDateKey !== todayKey && (
              <button
                type="button"
                onClick={() => onSelectDate(todayKey)}
                className="text-xs font-bold text-yellow-700 underline underline-offset-2 hover:text-zinc-950"
              >
                Jump to Today
              </button>
            )}
          </div>
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
            {weekDaysStrip.map((item) => {
              const isSelected = item.key === selectedDateKey;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => onSelectDate(item.key)}
                  className={`flex flex-col items-center justify-center rounded-2xl border px-1 py-2.5 text-center transition-all duration-150 ${
                    isSelected
                      ? "border-yellow-500 bg-yellow-400 text-zinc-950 shadow-sm"
                      : "border-yellow-200 bg-white text-zinc-700 hover:border-yellow-400 hover:bg-yellow-100/60"
                  }`}
                >
                  <span className="text-[11px] font-semibold">
                    {item.short}
                  </span>
                  <span className="mt-0.5 text-sm font-extrabold sm:text-base">
                    {item.dateNum}
                  </span>
                  <span
                    className={`mt-1 h-1.5 w-1.5 rounded-full ${
                      item.hasOutage
                        ? isSelected
                          ? "bg-zinc-950"
                          : "bg-yellow-500"
                        : "bg-transparent"
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Quick-Pick Area Chips + Add to Google Calendar */}
      <div className="mt-5 flex flex-col gap-3 border-t border-yellow-200/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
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
                onClick={() => handleAreaPick(id)}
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

        {googleCalendarUrl ? (
          <a
            href={googleCalendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-zinc-950 px-4 py-2 text-xs font-bold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800"
          >
            <svg
              className="h-3.5 w-3.5 text-yellow-400"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <path d="M16 2v4M8 2v4M3 10h18M12 14v4M10 16h4" />
            </svg>
            Add to Google Calendar
          </a>
        ) : (
          <button
            type="button"
            disabled
            title="Select a scheduled outage day within the next 7 days to add it to Google Calendar"
            className="inline-flex shrink-0 cursor-not-allowed items-center justify-center gap-2 rounded-full border border-zinc-200 bg-zinc-100 px-4 py-2 text-xs font-bold text-zinc-400"
          >
            <svg
              className="h-3.5 w-3.5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <path d="M16 2v4M8 2v4M3 10h18" />
            </svg>
            Add to Google Calendar
          </button>
        )}
      </div>
    </div>
  );
}
