"use client";

const WEEKDAYS = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const HOUR_MARKS = [0, 3, 6, 9, 12, 15, 18, 21, 24];

function formatHourMark(hour) {
  if (hour === 0 || hour === 24) return "12 AM";
  if (hour === 12) return "12 PM";
  return hour < 12 ? `${hour} AM` : `${hour - 12} PM`;
}

function formatShortRange(slot) {
  const toShort = (h) => {
    const whole = Math.floor(h);
    const mins = Math.round((h - whole) * 60);
    const period = whole >= 12 && whole < 24 ? "PM" : "AM";
    const hr12 = whole % 12 === 0 ? 12 : whole % 12;
    return mins > 0
      ? `${hr12}:${String(mins).padStart(2, "0")}${period}`
      : `${hr12}${period}`;
  };
  return `${toShort(slot.startHour)}–${toShort(slot.endHour)}`;
}

function parseLocalDateKey(key) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function getDiffInDays(fromKey, toKey) {
  const from = parseLocalDateKey(fromKey);
  const to = parseLocalDateKey(toKey);
  return Math.round((to.getTime() - from.getTime()) / (24 * 60 * 60 * 1000));
}

function formatReadableDate(key) {
  return parseLocalDateKey(key).toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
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

export default function ScheduleTimeline({
  selectedArea,
  schedule,
  todayKey,
  selectedDateKey,
  onResetToToday,
}) {
  if (!selectedDateKey) {
    return (
      <div className="mt-8 rounded-3xl border border-yellow-200 bg-white p-8 text-center text-sm text-zinc-500">
        Loading today&apos;s schedule…
      </div>
    );
  }

  const selectedDayName = WEEKDAYS[parseLocalDateKey(selectedDateKey).getDay()];
  const diffFromToday = todayKey ? getDiffInDays(todayKey, selectedDateKey) : 0;
  const isBeyondOneWeek = diffFromToday > 7;
  const hasOutageOnSelectedDay = schedule.activeDays.includes(selectedDayName);

  if (isBeyondOneWeek) {
    return (
      <div className="mt-8 rounded-3xl border-2 border-dashed border-yellow-400 bg-yellow-50/70 p-8 text-center sm:p-12">
        <div className="relative mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-400 text-zinc-950 shadow-sm">
          <span
            aria-hidden="true"
            className="absolute inset-0 animate-pulse-ring rounded-2xl border-2 border-yellow-400"
          />
          <svg
            className="h-8 w-8"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        </div>
        <span className="mt-5 inline-block rounded-full bg-yellow-200 px-3.5 py-1 text-xs font-bold tracking-wide text-zinc-900 uppercase">
          {formatReadableDate(selectedDateKey)}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-950">
          Scheduling in progress
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-600">
          The date you selected is more than one week away from today. Load
          shedding schedules for{" "}
          <span className="font-semibold text-zinc-900">
            {selectedArea.name}
          </span>{" "}
          are currently being finalized.
        </p>
        <button
          type="button"
          onClick={onResetToToday}
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-zinc-800"
        >
          Back to Today&apos;s Schedule
        </button>
      </div>
    );
  }

  if (!hasOutageOnSelectedDay) {
    return (
      <div className="mt-8 rounded-3xl border border-yellow-200 bg-white p-8 text-center shadow-lg shadow-yellow-100/70 sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-100 text-zinc-950">
          <svg
            className="h-8 w-8 text-yellow-500"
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
        </div>
        <span className="mt-5 inline-block rounded-full bg-yellow-100 px-3.5 py-1 text-xs font-bold tracking-wide text-zinc-900 uppercase">
          {formatReadableDate(selectedDateKey)}
        </span>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-950">
          No load shedding scheduled
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-600">
          Good news!{" "}
          <span className="font-semibold text-zinc-900">
            {selectedArea.name}
          </span>{" "}
          has no scheduled power cuts on{" "}
          <span className="font-semibold text-zinc-900">{selectedDayName}</span>
          .
        </p>

        <div className="mt-6 flex flex-col items-center gap-2">
          <span className="text-xs font-semibold text-zinc-500">
            Scheduled outage days for this area:
          </span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {schedule.activeDays.map((day) => (
              <span
                key={day}
                className="rounded-full border border-yellow-300 bg-yellow-50 px-3.5 py-1 text-xs font-bold text-zinc-900"
              >
                {day}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const daytimeSlots = schedule.slots.filter((s) => s.period === "Daytime");
  const eveningSlots = schedule.slots.filter((s) => s.period !== "Daytime");

  return (
    <div
      key={`${selectedArea.id}-${selectedDateKey}`}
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
            <span className="rounded-full bg-yellow-100 px-3 py-0.5 text-xs font-bold text-zinc-900">
              {formatReadableDate(selectedDateKey)}
            </span>
          </div>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-zinc-950">
            {selectedArea.name}
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            {selectedArea.zone} · Outage days: {schedule.daysLabel}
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
              Total Outage Today
            </p>
            <p className="text-xl font-extrabold text-zinc-950">
              {schedule.totalHoursPerDay}
            </p>
          </div>
        </div>
      </div>

      {/* 24-Hour Visual Timeline */}
      <div className="mt-6 rounded-2xl border border-yellow-200/80 bg-yellow-50/30 p-4 sm:p-5">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-bold text-zinc-950">
              24-Hour Outage Timeline — {selectedDayName}
            </h3>
            <p className="text-xs text-zinc-500">
              Shaded areas mark nighttime hours (12 AM – 6 AM &amp; 6 PM – 12 AM).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-zinc-700">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-yellow-400 ring-1 ring-yellow-600/30" />
              Daytime cut
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-zinc-900" />
              Night cut
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-xs bg-slate-200 ring-1 ring-slate-300" />
              Night hours
            </span>
          </div>
        </div>

        {/* Day / Night Zone Header Labels */}
        <div className="mt-4 flex text-[10px] font-bold tracking-wide uppercase sm:text-[11px]">
          <div className="w-1/4 truncate rounded-tl-lg bg-slate-200/80 px-2 py-1 text-center text-slate-700">
            🌙 Night
          </div>
          <div className="w-1/2 truncate bg-yellow-100/90 px-2 py-1 text-center text-zinc-800">
            ☀️ Daytime (6 AM – 6 PM)
          </div>
          <div className="w-1/4 truncate rounded-tr-lg bg-slate-200/80 px-2 py-1 text-center text-slate-700">
            🌙 Night
          </div>
        </div>

        {/* Main Timeline Track */}
        <div className="relative h-14 w-full overflow-hidden rounded-b-xl border border-t-0 border-zinc-200 bg-white">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-0 top-0 w-1/4 bg-slate-200/60"
          />
          <div
            aria-hidden="true"
            className="absolute bottom-0 right-0 top-0 w-1/4 bg-slate-200/60"
          />

          {HOUR_MARKS.slice(1, -1).map((mark) => (
            <div
              key={mark}
              aria-hidden="true"
              style={{ left: `${(mark / 24) * 100}%` }}
              className="absolute bottom-0 top-0 w-px bg-zinc-300/60"
            />
          ))}

          {schedule.slots.map((slot) => {
            const left = (slot.startHour / 24) * 100;
            const width = ((slot.endHour - slot.startHour) / 24) * 100;
            const isDaytime = slot.period === "Daytime";

            return (
              <div
                key={`${slot.label}-${slot.time}`}
                title={`${slot.label} (${slot.period}): ${slot.time}`}
                style={{ left: `${left}%`, width: `${width}%` }}
                className={`absolute bottom-2 top-2 z-10 flex items-center justify-center rounded-lg border px-1 shadow-xs transition-transform duration-150 hover:scale-y-105 ${
                  isDaytime
                    ? "border-yellow-500 bg-yellow-400 text-zinc-950"
                    : "border-zinc-950 bg-zinc-900 text-yellow-300"
                }`}
              >
                <span className="hidden truncate text-[10px] font-extrabold leading-none sm:inline">
                  {formatShortRange(slot)}
                </span>
              </div>
            );
          })}
        </div>

        {/* AM/PM Hour Axis */}
        <div className="mt-2 grid grid-cols-9 text-center text-[10px] font-semibold text-zinc-500 sm:text-[11px]">
          {HOUR_MARKS.map((mark, idx) => (
            <span
              key={mark}
              className={
                idx === 0
                  ? "text-left"
                  : idx === HOUR_MARKS.length - 1
                  ? "text-right"
                  : ""
              }
            >
              {formatHourMark(mark)}
            </span>
          ))}
        </div>

        {/* Verified Time Chips */}
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-yellow-200/70 pt-3">
          <span className="text-[11px] font-bold text-zinc-500 uppercase">
            Verified times:
          </span>
          {schedule.slots.map((slot) => {
            const isDaytime = slot.period === "Daytime";
            return (
              <span
                key={`chip-${slot.time}`}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                  isDaytime
                    ? "border border-yellow-400 bg-yellow-200/70 text-zinc-950"
                    : "bg-zinc-900 text-yellow-300"
                }`}
              >
                <span>{isDaytime ? "Day" : "Night"}:</span>
                <span>{slot.time}</span>
              </span>
            );
          })}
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

      {/* Evening / Night Timings */}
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

      {/* Weekly Schedule Days */}
      <div className="mt-7 flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-zinc-500">
          Weekly outage days:
        </span>
        {schedule.activeDays.map((day) => (
          <span
            key={day}
            className={`rounded-full px-3 py-1 text-xs font-bold ${
              day === selectedDayName
                ? "bg-yellow-400 text-zinc-950"
                : "border border-yellow-200 bg-yellow-50 text-zinc-700"
            }`}
          >
            {day}
          </span>
        ))}
      </div>

      {/* AI Smart Tip */}
      <div className="mt-7 flex items-start gap-3 rounded-2xl border border-yellow-200 bg-yellow-50/80 p-4">
        <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-yellow-400">
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
          </svg>
        </span>
        <div className="min-w-0">
          <p className="text-xs font-bold tracking-wide text-zinc-900 uppercase">
            BattiAlert Smart Suggestion
          </p>
          <p className="mt-0.5 text-sm leading-relaxed text-zinc-700">
            {schedule.aiTip}
          </p>
        </div>
      </div>
    </div>
  );
}
