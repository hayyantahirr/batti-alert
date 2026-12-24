"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  APPLIANCE_CATEGORIES,
  DEFAULT_APPLIANCES,
  calculateUnits,
} from "@/dataset/bill/appliances";

export default function AppliancePicker({ onAddAppliance }) {
  const [mode, setMode] = useState("preset"); // "preset" | "custom"
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [selectedPresetId, setSelectedPresetId] = useState("");

  // Editable values start empty until the user selects an option or switches to custom
  const [customName, setCustomName] = useState("");
  const [customCategory, setCustomCategory] = useState("Custom");
  const [watts, setWatts] = useState("");
  const [quantity, setQuantity] = useState("");
  const [hoursPerDay, setHoursPerDay] = useState("");
  const [daysPerMonth, setDaysPerMonth] = useState("");
  const [error, setError] = useState("");

  const containerRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    function handleOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  useEffect(() => {
    if (dropdownOpen && searchRef.current) {
      searchRef.current.focus();
    }
  }, [dropdownOpen]);

  const filteredAppliances = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEFAULT_APPLIANCES;
    return DEFAULT_APPLIANCES.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
    );
  }, [query]);

  const selectedPreset = useMemo(
    () => DEFAULT_APPLIANCES.find((a) => a.id === selectedPresetId) || null,
    [selectedPresetId]
  );

  const previewUnits = calculateUnits({
    watts,
    quantity,
    hoursPerDay,
    daysPerMonth,
  });

  function handleSelectPreset(appliance) {
    setSelectedPresetId(appliance.id);
    setWatts(appliance.watts);
    setHoursPerDay("");
    setDaysPerMonth("");
    setQuantity("");
    setDropdownOpen(false);
    setQuery("");
    setError("");
  }

  function handleSwitchMode(nextMode) {
    setMode(nextMode);
    setError("");
    if (nextMode === "custom") {
      setCustomName("");
      setCustomCategory("Custom");
      setWatts("");
      setQuantity("");
      setHoursPerDay("");
      setDaysPerMonth("");
    } else if (selectedPreset) {
      handleSelectPreset(selectedPreset);
    } else {
      setWatts("");
      setQuantity("");
      setHoursPerDay("");
      setDaysPerMonth("");
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (mode === "preset" && !selectedPreset) {
      setError("Please select an appliance from the dropdown.");
      return;
    }

    const finalName =
      mode === "custom" ? customName.trim() : selectedPreset.name;
    const finalCategory =
      mode === "custom" ? customCategory : selectedPreset.category;

    const missing = [];
    if (!finalName) missing.push("Appliance Name");
    if (watts === "" || Number(watts) <= 0) missing.push("Power (Watts)");
    if (quantity === "" || Number(quantity) <= 0) missing.push("Quantity");
    if (hoursPerDay === "" || Number(hoursPerDay) <= 0) {
      missing.push("Hours / Day");
    }
    if (daysPerMonth === "" || Number(daysPerMonth) <= 0) {
      missing.push("Days / Month");
    }

    if (missing.length > 0) {
      setError(`Please fill in all required fields: ${missing.join(", ")}.`);
      return;
    }

    if (Number(hoursPerDay) > 24) {
      setError("Hours per day cannot be more than 24.");
      return;
    }
    if (Number(daysPerMonth) > 31) {
      setError("Days per month cannot be more than 31.");
      return;
    }

    onAddAppliance({
      uid: `${mode}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: finalName,
      category: finalCategory,
      watts: Number(watts),
      quantity: Number(quantity),
      hoursPerDay: Number(hoursPerDay),
      daysPerMonth: Number(daysPerMonth),
      isCustom: mode === "custom",
    });

    setError("");
    if (mode === "custom") {
      setCustomName("");
      setWatts("");
      setQuantity("");
      setHoursPerDay("");
      setDaysPerMonth("");
    } else {
      setSelectedPresetId("");
      setWatts("");
      setQuantity("");
      setHoursPerDay("");
      setDaysPerMonth("");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-yellow-200 bg-yellow-50/50 p-5 sm:p-6"
    >
      {/* Mode Switch Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-base font-extrabold text-zinc-950">
          Add an Appliance
        </h2>
        <div className="inline-flex rounded-full border border-yellow-300 bg-white p-1">
          <button
            type="button"
            onClick={() => handleSwitchMode("preset")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              mode === "preset"
                ? "bg-yellow-400 text-zinc-950"
                : "text-zinc-600 hover:text-zinc-950"
            }`}
          >
            Select Appliance
          </button>
          <button
            type="button"
            onClick={() => handleSwitchMode("custom")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
              mode === "custom"
                ? "bg-yellow-400 text-zinc-950"
                : "text-zinc-600 hover:text-zinc-950"
            }`}
          >
            + Custom Appliance
          </button>
        </div>
      </div>

      {/* Appliance Selector OR Custom Name Input */}
      {mode === "preset" ? (
        <div className="mt-5">
          <label
            htmlFor="appliance-dropdown-btn"
            className="mb-1.5 block text-xs font-bold tracking-wide text-zinc-700 uppercase"
          >
            Choose from common appliances
          </label>
          <div ref={containerRef} className="relative">
            <button
              id="appliance-dropdown-btn"
              type="button"
              onClick={() => setDropdownOpen((prev) => !prev)}
              aria-expanded={dropdownOpen}
              aria-haspopup="listbox"
              className="flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-yellow-300 bg-white px-4 py-3 text-left shadow-sm transition-all hover:border-yellow-400 focus:border-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-200/60"
            >
              {selectedPreset ? (
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-zinc-950 sm:text-base">
                    {selectedPreset.name}
                  </p>
                  <p className="truncate text-xs text-zinc-500">
                    {selectedPreset.category} · Default {selectedPreset.watts}W
                  </p>
                </div>
              ) : (
                <span className="text-sm font-semibold text-zinc-500 sm:text-base">
                  Select an option
                </span>
              )}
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
                aria-label="Appliances"
                className="absolute left-0 right-0 z-30 mt-2 overflow-hidden rounded-2xl border border-yellow-300 bg-white shadow-xl shadow-yellow-200/50"
              >
                <div className="border-b border-yellow-100 bg-yellow-50/60 p-2.5">
                  <input
                    ref={searchRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search appliance (e.g. AC, fan, iron, fridge)..."
                    className="w-full rounded-xl border border-yellow-200 bg-white px-3.5 py-2 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-yellow-400 focus:outline-none focus:ring-2 focus:ring-yellow-200"
                  />
                </div>
                <ul className="max-h-64 overflow-y-auto p-1.5">
                  {filteredAppliances.length === 0 ? (
                    <li className="px-4 py-5 text-center text-xs text-zinc-500">
                      No appliance found. Try{" "}
                      <button
                        type="button"
                        onClick={() => {
                          setDropdownOpen(false);
                          handleSwitchMode("custom");
                        }}
                        className="font-bold text-yellow-700 underline"
                      >
                        adding a custom appliance
                      </button>
                      .
                    </li>
                  ) : (
                    filteredAppliances.map((item) => {
                      const active = selectedPreset?.id === item.id;
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            role="option"
                            aria-selected={active}
                            onClick={() => handleSelectPreset(item)}
                            className={`flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
                              active
                                ? "bg-yellow-400 text-zinc-950"
                                : "text-zinc-800 hover:bg-yellow-100/70"
                            }`}
                          >
                            <div className="min-w-0">
                              <p className="truncate text-sm font-bold">
                                {item.name}
                              </p>
                              <p
                                className={`truncate text-xs ${
                                  active ? "text-zinc-900/80" : "text-zinc-500"
                                }`}
                              >
                                {item.category}
                              </p>
                            </div>
                            <span
                              className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                active
                                  ? "bg-white text-zinc-950"
                                  : "bg-yellow-100 text-zinc-800"
                              }`}
                            >
                              {item.watts}W
                            </span>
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
      ) : (
        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label
              htmlFor="custom-appliance-name"
              className="mb-1.5 block text-xs font-bold tracking-wide text-zinc-700 uppercase"
            >
              Appliance Name
            </label>
            <input
              id="custom-appliance-name"
              type="text"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="e.g. Coffee Maker, Room Heater, Gaming Console"
              className="w-full rounded-2xl border-2 border-yellow-300 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 placeholder:text-zinc-400 focus:border-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-200/60"
            />
          </div>
          <div>
            <label
              htmlFor="custom-appliance-category"
              className="mb-1.5 block text-xs font-bold tracking-wide text-zinc-700 uppercase"
            >
              Category
            </label>
            <select
              id="custom-appliance-category"
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              className="w-full rounded-2xl border-2 border-yellow-300 bg-white px-3.5 py-2.5 text-sm font-semibold text-zinc-950 focus:border-yellow-500 focus:outline-none focus:ring-4 focus:ring-yellow-200/60"
            >
              {APPLIANCE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Editable Power Rating, Qty, Hours/Day, Days/Month */}
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div>
          <label
            htmlFor="bill-watts"
            className="mb-1 block text-[11px] font-bold tracking-wide text-zinc-600 uppercase"
          >
            Power (Watts)
          </label>
          <input
            id="bill-watts"
            type="number"
            min="1"
            step="1"
            placeholder="e.g. 75"
            value={watts}
            onChange={(e) => setWatts(e.target.value)}
            className="w-full rounded-xl border border-yellow-300 bg-white px-3 py-2 text-sm font-bold text-zinc-950 placeholder:font-normal placeholder:text-zinc-400 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-200"
          />
        </div>
        <div>
          <label
            htmlFor="bill-qty"
            className="mb-1 block text-[11px] font-bold tracking-wide text-zinc-600 uppercase"
          >
            Quantity
          </label>
          <input
            id="bill-qty"
            type="number"
            min="1"
            step="1"
            placeholder="e.g. 1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className="w-full rounded-xl border border-yellow-300 bg-white px-3 py-2 text-sm font-bold text-zinc-950 placeholder:font-normal placeholder:text-zinc-400 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-200"
          />
        </div>
        <div>
          <label
            htmlFor="bill-hours"
            className="mb-1 block text-[11px] font-bold tracking-wide text-zinc-600 uppercase"
          >
            Hours / Day
          </label>
          <input
            id="bill-hours"
            type="number"
            min="0.1"
            max="24"
            step="0.1"
            placeholder="e.g. 6"
            value={hoursPerDay}
            onChange={(e) => setHoursPerDay(e.target.value)}
            className="w-full rounded-xl border border-yellow-300 bg-white px-3 py-2 text-sm font-bold text-zinc-950 placeholder:font-normal placeholder:text-zinc-400 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-200"
          />
        </div>
        <div>
          <label
            htmlFor="bill-days"
            className="mb-1 block text-[11px] font-bold tracking-wide text-zinc-600 uppercase"
          >
            Days / Month
          </label>
          <input
            id="bill-days"
            type="number"
            min="1"
            max="31"
            step="1"
            placeholder="e.g. 30"
            value={daysPerMonth}
            onChange={(e) => setDaysPerMonth(e.target.value)}
            className="w-full rounded-xl border border-yellow-300 bg-white px-3 py-2 text-sm font-bold text-zinc-950 placeholder:font-normal placeholder:text-zinc-400 focus:border-yellow-500 focus:outline-none focus:ring-2 focus:ring-yellow-200"
          />
        </div>
      </div>

      {error && (
        <p className="mt-3 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}

      {/* Preview + Submit Row */}
      <div className="mt-5 flex flex-col gap-3 border-t border-yellow-200/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-zinc-600">
          Estimated usage:{" "}
          <span className="font-extrabold text-zinc-950">
            {previewUnits.toFixed(1)} kWh / month
          </span>
        </p>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow-400 px-6 py-2.5 text-sm font-bold text-zinc-950 shadow-sm shadow-yellow-300/70 transition-all duration-200 hover:-translate-y-0.5 hover:bg-yellow-300"
        >
          <span>+</span>
          {mode === "custom" ? "Add Custom Appliance" : "Add to Bill List"}
        </button>
      </div>
    </form>
  );
}
