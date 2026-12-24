"use client";

import { useMemo } from "react";

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function formatCountdown(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    days,
    hours: String(hours).padStart(2, "0"),
    minutes: String(minutes).padStart(2, "0"),
    seconds: String(seconds).padStart(2, "0"),
  };
}

function getLiveOutageStatus(schedule, nowDate) {
  if (!schedule || !nowDate) return null;

  const nowMs = nowDate.getTime();
  const baseYear = nowDate.getFullYear();
  const baseMonth = nowDate.getMonth();
  const baseDay = nowDate.getDate();

  let nextEvent = null;

  for (let offset = 0; offset <= 7; offset++) {
    const dayDate = new Date(baseYear, baseMonth, baseDay + offset);
    const dayName = WEEKDAYS[dayDate.getDay()];

    if (!schedule.activeDays.includes(dayName)) continue;

    const sortedSlots = [...schedule.slots].sort(
      (a, b) => a.startHour - b.startHour
    );

    for (const slot of sortedSlots) {
      const startH = Math.floor(slot.startHour);
      const startM = Math.round((slot.startHour - startH) * 60);
      const endH = Math.floor(slot.endHour);
      const endM = Math.round((slot.endHour - endH) * 60);

      const startMs = new Date(
        dayDate.getFullYear(),
        dayDate.getMonth(),
        dayDate.getDate(),
        startH,
        startM,
        0
      ).getTime();

      const endMs = new Date(
        dayDate.getFullYear(),
        dayDate.getMonth(),
        dayDate.getDate(),
        endH,
        endM,
        0
      ).getTime();

      if (nowMs >= startMs && nowMs < endMs) {
        const totalMs = endMs - startMs;
        const elapsedMs = nowMs - startMs;
        const progress = Math.min(100, Math.max(0, (elapsedMs / totalMs) * 100));
        return {
          mode: "active",
          slot,
          dayLabel: "Today",
          remainingMs: endMs - nowMs,
          progress,
        };
      }

      if (startMs > nowMs && !nextEvent) {
        nextEvent = {
          mode: "upcoming",
          slot,
          dayLabel: offset === 0 ? "Today" : offset === 1 ? "Tomorrow" : dayName,
          remainingMs: startMs - nowMs,
        };
      }
    }

    if (nextEvent) break;
  }

  return nextEvent;
}

export default function OutageCountdown({ selectedArea, schedule, nowDate }) {
  const liveStatus = useMemo(
    () => getLiveOutageStatus(schedule, nowDate),
    [schedule, nowDate]
  );

  if (!liveStatus) return null;

  const t = formatCountdown(liveStatus.remainingMs);
  const isActive = liveStatus.mode === "active";

  return (
    <div
      className={`mt-6 overflow-hidden rounded-3xl border p-5 shadow-md transition-colors sm:p-6 ${
        isActive
          ? "border-zinc-950 bg-zinc-950 text-white shadow-zinc-300/60"
          : "border-yellow-300 bg-yellow-400 text-zinc-950 shadow-yellow-200/70"
      }`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase ${
              isActive
                ? "bg-yellow-400 text-zinc-950"
                : "bg-white text-zinc-950"
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span
                className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-75 ${
                  isActive ? "bg-zinc-950" : "bg-yellow-500"
                }`}
              />
              <span
                className={`relative inline-flex h-2 w-2 rounded-full ${
                  isActive ? "bg-zinc-950" : "bg-yellow-500"
                }`}
              />
            </span>
            {isActive ? "Outage Active Now" : "Live Countdown"}
          </span>
          <h2
            className={`mt-3 text-xl font-extrabold tracking-tight sm:text-2xl ${
              isActive ? "text-white" : "text-zinc-950"
            }`}
          >
            {isActive
              ? "Power expected back in"
              : "Next load shedding starts in"}
          </h2>
          <p
            className={`mt-1 text-xs font-medium sm:text-sm ${
              isActive ? "text-zinc-300" : "text-zinc-900/80"
            }`}
          >
            {selectedArea.name} · {liveStatus.dayLabel} ·{" "}
            <span className="font-bold">{liveStatus.slot.time}</span> (
            {liveStatus.slot.period})
          </p>
        </div>

        {/* Countdown Digits */}
        <div className="flex shrink-0 items-center gap-2 tabular-nums">
          {t.days > 0 && (
            <div
              className={`flex min-w-[54px] flex-col items-center rounded-2xl px-2.5 py-2 ${
                isActive
                  ? "bg-zinc-800 text-yellow-300"
                  : "bg-white text-zinc-950 shadow-2xs"
              }`}
            >
              <span className="text-xl font-extrabold leading-none sm:text-2xl">
                {t.days}
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase opacity-70">
                {t.days === 1 ? "day" : "days"}
              </span>
            </div>
          )}
          {[
            { val: t.hours, label: "hrs" },
            { val: t.minutes, label: "min" },
            { val: t.seconds, label: "sec" },
          ].map((unit) => (
            <div
              key={unit.label}
              className={`flex min-w-[54px] flex-col items-center rounded-2xl px-2.5 py-2 ${
                isActive
                  ? "bg-zinc-800 text-yellow-300"
                  : "bg-white text-zinc-950 shadow-2xs"
              }`}
            >
              <span className="text-xl font-extrabold leading-none sm:text-2xl">
                {unit.val}
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase opacity-70">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {isActive && (
        <div className="mt-4">
          <div className="mb-1 flex justify-between text-[11px] font-semibold text-zinc-300">
            <span>Outage progress</span>
            <span>{Math.round(liveStatus.progress)}% elapsed</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-800">
            <div
              className="animate-progress-shimmer h-full rounded-full transition-all duration-1000"
              style={{ width: `${liveStatus.progress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
