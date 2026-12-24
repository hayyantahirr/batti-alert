"use client";

import { useEffect, useMemo, useState } from "react";
import { KARACHI_AREAS } from "@/dataset/schedule/area";
import { LOAD_SHEDDING_SCHEDULE } from "@/dataset/schedule/loadSheddingScedule";
import AreaDateSelector from "./AreaDateSelector";
import OutageCountdown from "./OutageCountdown";
import ScheduleTimeline from "./ScheduleTimeline";

const AREA_STORAGE_KEY = "batti-alert-selected-area";

function toLocalDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export default function ScheduleViewer() {
  const [selectedAreaId, setSelectedAreaId] = useState(KARACHI_AREAS[0].id);
  const [areaSaved, setAreaSaved] = useState(false);
  const [todayKey, setTodayKey] = useState("");
  const [selectedDateKey, setSelectedDateKey] = useState("");
  const [nowDate, setNowDate] = useState(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(AREA_STORAGE_KEY);
      if (saved && KARACHI_AREAS.some((area) => area.id === saved)) {
        setSelectedAreaId(saved);
        setAreaSaved(true);
      }
    } catch {
      // Ignore storage errors
    }

    const initialNow = new Date();
    const key = toLocalDateKey(initialNow);
    setTodayKey(key);
    setSelectedDateKey(key);
    setNowDate(initialNow);

    const interval = setInterval(() => {
      const current = new Date();
      setNowDate(current);
      const currentKey = toLocalDateKey(current);
      setTodayKey((prev) => (prev === currentKey ? prev : currentKey));
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const selectedArea = useMemo(
    () =>
      KARACHI_AREAS.find((area) => area.id === selectedAreaId) ||
      KARACHI_AREAS[0],
    [selectedAreaId]
  );

  const schedule = LOAD_SHEDDING_SCHEDULE[selectedArea.id];

  function handleSelectArea(areaId) {
    setSelectedAreaId(areaId);
    try {
      window.localStorage.setItem(AREA_STORAGE_KEY, areaId);
      setAreaSaved(true);
    } catch {
      // Ignore storage errors
    }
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
          Check outage timings by area &amp; date
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
          Select your Karachi area and pick any day from the calendar. Schedules
          are published up to 7 days ahead and vary by day for each area.
        </p>
      </div>

      {/* 1. Area & Date Selection */}
      <AreaDateSelector
        selectedArea={selectedArea}
        schedule={schedule}
        areaSaved={areaSaved}
        todayKey={todayKey}
        selectedDateKey={selectedDateKey}
        onSelectArea={handleSelectArea}
        onSelectDate={setSelectedDateKey}
      />

      {/* 2. Live Outage Countdown */}
      <OutageCountdown
        selectedArea={selectedArea}
        schedule={schedule}
        nowDate={nowDate}
      />

      {/* 3. Schedule Timeline & Day States */}
      <ScheduleTimeline
        selectedArea={selectedArea}
        schedule={schedule}
        todayKey={todayKey}
        selectedDateKey={selectedDateKey}
        onResetToToday={() => setSelectedDateKey(todayKey)}
      />

      <p className="mt-4 text-center text-xs text-zinc-400">
        Sample dummy timings for Karachi areas for demonstration purposes.
      </p>
    </div>
  );
}
