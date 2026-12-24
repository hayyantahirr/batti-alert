"use client";

import { calculateUnits } from "@/dataset/bill/appliances";

export default function ApplianceList({
  items,
  totalUnits,
  onUpdateItem,
  onRemoveItem,
  onClearAll,
}) {
  return (
    <div className="mt-6 rounded-3xl border border-yellow-200 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="text-base font-extrabold text-zinc-950">
            Your Appliances ({items.length})
          </h2>
          <p className="text-xs text-zinc-500">
            Edit watts, quantity, hours, or days inline to see instant bill
            updates.
          </p>
        </div>
        {items.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="text-xs font-bold text-zinc-500 underline underline-offset-2 transition-colors hover:text-zinc-950"
          >
            Clear all
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="mt-5 rounded-2xl border border-dashed border-yellow-300 bg-yellow-50/40 px-4 py-10 text-center">
          <p className="text-sm font-semibold text-zinc-700">
            No appliances added yet.
          </p>
          <p className="mt-1 text-xs text-zinc-500">
            Select an appliance from the dropdown above or add a custom one to
            estimate your bill.
          </p>
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          {items.map((item) => {
            const units = calculateUnits(item);
            const share = totalUnits > 0 ? (units / totalUnits) * 100 : 0;

            return (
              <div
                key={item.uid}
                className="rounded-2xl border border-yellow-200/80 bg-yellow-50/30 p-4 transition-colors hover:border-yellow-300"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-zinc-950">
                        {item.name}
                      </h3>
                      <span className="rounded-full bg-yellow-100 px-2 py-0.5 text-[10px] font-bold text-zinc-800">
                        {item.category}
                      </span>
                      {item.isCustom && (
                        <span className="rounded-full bg-zinc-900 px-2 py-0.5 text-[10px] font-bold text-yellow-300">
                          Custom
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-sm font-extrabold text-zinc-950">
                      {units.toFixed(1)}{" "}
                      <span className="text-xs font-semibold text-zinc-500">
                        kWh
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.uid)}
                      aria-label={`Remove ${item.name}`}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                    >
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
                      </svg>
                    </button>
                  </div>
                </div>

                {/* Inline Editable Controls */}
                <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  <label className="block">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase">
                      Watts
                    </span>
                    <input
                      type="number"
                      min="1"
                      value={item.watts}
                      onChange={(e) =>
                        onUpdateItem(item.uid, "watts", Number(e.target.value))
                      }
                      className="mt-0.5 w-full rounded-lg border border-yellow-200 bg-white px-2.5 py-1.5 text-xs font-bold text-zinc-900 focus:border-yellow-400 focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase">
                      Qty
                    </span>
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) =>
                        onUpdateItem(
                          item.uid,
                          "quantity",
                          Number(e.target.value)
                        )
                      }
                      className="mt-0.5 w-full rounded-lg border border-yellow-200 bg-white px-2.5 py-1.5 text-xs font-bold text-zinc-900 focus:border-yellow-400 focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase">
                      Hrs/Day
                    </span>
                    <input
                      type="number"
                      min="0.1"
                      max="24"
                      step="0.1"
                      value={item.hoursPerDay}
                      onChange={(e) =>
                        onUpdateItem(
                          item.uid,
                          "hoursPerDay",
                          Number(e.target.value)
                        )
                      }
                      className="mt-0.5 w-full rounded-lg border border-yellow-200 bg-white px-2.5 py-1.5 text-xs font-bold text-zinc-900 focus:border-yellow-400 focus:outline-none"
                    />
                  </label>
                  <label className="block">
                    <span className="text-[10px] font-bold text-zinc-500 uppercase">
                      Days/Mo
                    </span>
                    <input
                      type="number"
                      min="1"
                      max="31"
                      value={item.daysPerMonth}
                      onChange={(e) =>
                        onUpdateItem(
                          item.uid,
                          "daysPerMonth",
                          Number(e.target.value)
                        )
                      }
                      className="mt-0.5 w-full rounded-lg border border-yellow-200 bg-white px-2.5 py-1.5 text-xs font-bold text-zinc-900 focus:border-yellow-400 focus:outline-none"
                    />
                  </label>
                </div>

                {/* Usage Share Bar */}
                <div className="mt-3 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-yellow-100">
                    <div
                      style={{ width: `${Math.min(100, share)}%` }}
                      className="h-full rounded-full bg-yellow-400 transition-all duration-300"
                    />
                  </div>
                  <span className="w-10 text-right text-[10px] font-bold text-zinc-500">
                    {share.toFixed(0)}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
