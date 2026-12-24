"use client";

import {
  ESTIMATED_TAX_RATE,
  calculateUnits,
} from "@/dataset/bill/appliances";

function formatPKR(amount) {
  return `PKR ${Math.round(amount).toLocaleString("en-PK")}`;
}

export default function BillSummary({ items, breakdown }) {
  const topConsumer =
    items.length > 0
      ? [...items]
          .map((item) => ({ ...item, units: calculateUnits(item) }))
          .sort((a, b) => b.units - a.units)[0]
      : null;

  const potentialMonthlySaving =
    topConsumer && topConsumer.hoursPerDay > 1
      ? ((topConsumer.watts * topConsumer.quantity * 1 * topConsumer.daysPerMonth) /
          1000) *
        (breakdown.highestSlab?.rate || 18)
      : 0;

  return (
    <aside className="space-y-5 lg:sticky lg:top-24">
      {/* Main Estimated Bill Card */}
      <div className="overflow-hidden rounded-3xl border border-yellow-300 bg-yellow-400 p-6 text-zinc-950 shadow-lg shadow-yellow-200/70">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold tracking-wide uppercase">
          <span className="h-2 w-2 rounded-full bg-yellow-500" />
          Estimated Monthly Bill
        </span>

        <p className="mt-4 text-4xl font-extrabold tracking-tight tabular-nums">
          {formatPKR(breakdown.totalBill)}
        </p>
        <p className="mt-1 text-sm font-semibold text-zinc-900/80">
          {breakdown.totalUnits.toFixed(1)} total units (kWh / month)
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-white/80 p-3.5 text-xs">
          <div>
            <p className="font-semibold text-zinc-500">Current Slab</p>
            <p className="mt-0.5 font-extrabold text-zinc-950">
              {breakdown.highestSlab.label}
            </p>
          </div>
          <div>
            <p className="font-semibold text-zinc-500">Avg. Rate / Unit</p>
            <p className="mt-0.5 font-extrabold text-zinc-950">
              PKR {breakdown.averageRate.toFixed(1)}
            </p>
          </div>
        </div>
      </div>

      {/* Cost Breakdown Card */}
      <div className="rounded-3xl border border-yellow-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-extrabold text-zinc-950">Bill Breakdown</h3>

        <div className="mt-4 space-y-2.5 text-sm">
          <div className="flex items-center justify-between text-zinc-700">
            <span>Base energy charge</span>
            <span className="font-bold text-zinc-950">
              {formatPKR(breakdown.baseCost)}
            </span>
          </div>
          <div className="flex items-center justify-between text-zinc-700">
            <span>Est. taxes &amp; charges ({Math.round(ESTIMATED_TAX_RATE * 100)}%)</span>
            <span className="font-bold text-zinc-950">
              {formatPKR(breakdown.estimatedTaxes)}
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-yellow-200 pt-2.5 text-base font-extrabold text-zinc-950">
            <span>Total Estimate</span>
            <span>{formatPKR(breakdown.totalBill)}</span>
          </div>
        </div>

        {/* Progressive Slab Details */}
        {breakdown.slabDetails.length > 0 && (
          <div className="mt-5 border-t border-yellow-100 pt-4">
            <p className="mb-2 text-[11px] font-bold tracking-wide text-zinc-500 uppercase">
              Slab-wise Calculation
            </p>
            <div className="space-y-1.5 text-xs">
              {breakdown.slabDetails.map((slab) => (
                <div
                  key={slab.label}
                  className="flex items-center justify-between text-zinc-600"
                >
                  <span>
                    {slab.label} ({slab.units.toFixed(0)} u × {slab.rate})
                  </span>
                  <span className="font-bold text-zinc-900">
                    {formatPKR(slab.cost)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* BattiAlert AI Tip */}
      {topConsumer && (
        <div className="rounded-3xl border border-yellow-200 bg-yellow-50/80 p-5">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-yellow-400 text-xs font-black text-zinc-950">
              AI
            </span>
            <div>
              <p className="text-xs font-bold tracking-wide text-zinc-900 uppercase">
                BattiAlert Smart Insight
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-700">
                Your highest usage comes from{" "}
                <span className="font-bold text-zinc-950">
                  {topConsumer.name}
                </span>{" "}
                ({topConsumer.units.toFixed(1)} kWh/month).
                {potentialMonthlySaving > 0 && (
                  <>
                    {" "}
                    Reducing it by just <strong>1 hour/day</strong> could save
                    roughly{" "}
                    <strong className="text-zinc-950">
                      {formatPKR(potentialMonthlySaving)}
                    </strong>{" "}
                    per month.
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      )}

      <p className="px-2 text-center text-[11px] text-zinc-400">
        Estimates use sample progressive residential tariff slabs (PKR) for
        demonstration purposes.
      </p>
    </aside>
  );
}
