"use client";

import { TARIFF_FEES, calculateUnits } from "@/dataset/bill/appliances";

function formatPKR(amount) {
  return `PKR ${Math.round(amount).toLocaleString("en-PK")}`;
}

export default function BillSummary({
  items,
  breakdown,
  isProtected,
  onToggleProtected,
  isFiler,
  onToggleFiler,
}) {
  const topConsumer =
    items.length > 0
      ? [...items]
          .map((item) => ({ ...item, units: calculateUnits(item) }))
          .sort((a, b) => b.units - a.units)[0]
      : null;

  const savedUnits =
    topConsumer && topConsumer.hoursPerDay > 1
      ? (topConsumer.watts * topConsumer.quantity * 1 * topConsumer.daysPerMonth) /
        1000
      : 0;

  // Approximate effective rate per unit including FC/FCA/QTA, 1.5% duty & 18% GST
  const baseUnitRate = breakdown.highestSlab?.rate || 0;
  const effectiveUnitRate =
    baseUnitRate > 0
      ? (baseUnitRate +
          TARIFF_FEES.fcSurchargePerUnit +
          TARIFF_FEES.fcaPerUnit +
          TARIFF_FEES.qtaPerUnit) *
          (1 + TARIFF_FEES.gstRate) +
        baseUnitRate * TARIFF_FEES.electricityDutyRate
      : 0;
  const potentialMonthlySaving = savedUnits * effectiveUnitRate;

  const closeToProtectedLimit =
    isProtected && breakdown.totalUnits > 170 && breakdown.totalUnits <= 200;

  return (
    <aside className="space-y-5 lg:sticky lg:top-24">
      {/* Main Estimated Bill Card */}
      <div className="overflow-hidden rounded-3xl border border-yellow-300 bg-yellow-400 p-6 text-zinc-950 shadow-lg shadow-yellow-200/70">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-[11px] font-bold tracking-wide uppercase">
            <span className="h-2 w-2 rounded-full bg-yellow-500" />
            Estimated Monthly Bill
          </span>
          <span className="rounded-full bg-zinc-950 px-2.5 py-0.5 text-[10px] font-bold text-yellow-300">
            {breakdown.effectiveCategory}
          </span>
        </div>

        <p className="mt-4 text-4xl font-extrabold tracking-tight tabular-nums">
          {formatPKR(breakdown.totalBill)}
        </p>
        <p className="mt-1 text-sm font-semibold text-zinc-900/80">
          {breakdown.totalUnits.toFixed(1)} total units (kWh / month)
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-white/85 p-3.5 text-xs">
          <div>
            <p className="font-semibold text-zinc-500">Current Slab</p>
            <p className="mt-0.5 font-extrabold text-zinc-950">
              {breakdown.highestSlab.label}
            </p>
          </div>
          <div>
            <p className="font-semibold text-zinc-500">Base Rate / Unit</p>
            <p className="mt-0.5 font-extrabold text-zinc-950">
              {breakdown.totalUnits > 0
                ? `PKR ${breakdown.averageRate.toFixed(2)}`
                : "PKR 0.00"}
            </p>
          </div>
        </div>

        {breakdown.protectedLost && (
          <p className="mt-3 rounded-xl bg-zinc-950/90 px-3 py-2 text-[11px] font-semibold text-yellow-300">
            Usage crossed 200 units — unprotected tariff rates automatically
            applied.
          </p>
        )}
      </div>

      {/* Tariff Category & Tax Status Toggles */}
      <div className="rounded-3xl border border-yellow-200 bg-white p-4 shadow-sm">
        <div className="flex items-center justify-between gap-3 py-1">
          <div>
            <p className="text-xs font-bold text-zinc-900">
              Protected Consumer
            </p>
            <p className="text-[11px] text-zinc-500">
              ≤200 units/mo for past 6 months
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={isProtected}
            onClick={onToggleProtected}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
              isProtected ? "bg-yellow-400" : "bg-zinc-200"
            }`}
          >
            <span
              className={`mt-0.5 inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                isProtected ? "translate-x-5.5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between gap-3 border-t border-yellow-100 pt-3">
          <div>
            <p className="text-xs font-bold text-zinc-900">
              Active Tax Filer (ATL)
            </p>
            <p className="text-[11px] text-zinc-500">
              Non-filers pay 7.5% WHT above Rs. 25,000
            </p>
          </div>
          <button
            type="button"
            role="switch"
            aria-checked={isFiler}
            onClick={onToggleFiler}
            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors ${
              isFiler ? "bg-yellow-400" : "bg-zinc-200"
            }`}
          >
            <span
              className={`mt-0.5 inline-block h-5 w-5 rounded-full bg-white shadow transition-transform ${
                isFiler ? "translate-x-5.5" : "translate-x-0.5"
              }`}
            />
          </button>
        </div>
      </div>

      {/* Cost & Tax Breakdown Card */}
      <div className="rounded-3xl border border-yellow-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-extrabold text-zinc-950">
          K-Electric / NEPRA Breakdown
        </h3>

        <div className="mt-4 space-y-2 text-xs sm:text-sm">
          <div className="flex items-center justify-between text-zinc-700">
            <span>Variable energy charges</span>
            <span className="font-bold text-zinc-950">
              {formatPKR(breakdown.energyCharge)}
            </span>
          </div>
          <div className="flex items-center justify-between text-zinc-700">
            <span>Fixed charges</span>
            <span className="font-bold text-zinc-950">
              {formatPKR(breakdown.fixedCharge)}
            </span>
          </div>
          <div className="flex items-center justify-between text-zinc-700">
            <span>FC Surcharge (Rs. {TARIFF_FEES.fcSurchargePerUnit}/u)</span>
            <span className="font-bold text-zinc-950">
              {formatPKR(breakdown.fcSurcharge)}
            </span>
          </div>
          <div className="flex items-center justify-between text-zinc-700">
            <span>FCA avg (Rs. {TARIFF_FEES.fcaPerUnit}/u)</span>
            <span className="font-bold text-zinc-950">
              {formatPKR(breakdown.fcaAdjustment)}
            </span>
          </div>
          <div className="flex items-center justify-between text-zinc-700">
            <span>QTA avg (Rs. {TARIFF_FEES.qtaPerUnit}/u)</span>
            <span className="font-bold text-zinc-950">
              {formatPKR(breakdown.qtaAdjustment)}
            </span>
          </div>
          <div className="flex items-center justify-between border-t border-yellow-100 pt-2 text-zinc-700">
            <span>Electricity Duty (1.5%)</span>
            <span className="font-bold text-zinc-950">
              {formatPKR(breakdown.electricityDuty)}
            </span>
          </div>
          <div className="flex items-center justify-between text-zinc-700">
            <span>GST (18%)</span>
            <span className="font-bold text-zinc-950">
              {formatPKR(breakdown.gst)}
            </span>
          </div>
          <div className="flex items-center justify-between text-zinc-700">
            <span>PTV TV Fee</span>
            <span className="font-bold text-zinc-950">
              {formatPKR(breakdown.tvFee)}
            </span>
          </div>
          <div className="flex items-center justify-between text-zinc-700">
            <span>
              Income Tax (WHT){" "}
              {isFiler && (
                <span className="text-[10px] font-semibold text-zinc-400">
                  (Exempt)
                </span>
              )}
            </span>
            <span className="font-bold text-zinc-950">
              {formatPKR(breakdown.incomeTax)}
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
              Slab-wise Energy Charges
            </p>
            <div className="space-y-1.5 text-xs">
              {breakdown.slabDetails.map((slab) => (
                <div
                  key={slab.label}
                  className="flex items-center justify-between text-zinc-600"
                >
                  <span>
                    {slab.label} ({slab.units.toFixed(0)} u × Rs.{" "}
                    {slab.rate.toFixed(2)})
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
                    per month (incl. surcharges &amp; GST).
                  </>
                )}
              </p>
              {closeToProtectedLimit && (
                <p className="mt-2 rounded-xl border border-yellow-300 bg-yellow-100 px-3 py-1.5 text-[11px] font-semibold text-zinc-900">
                  Heads up: You&apos;re only{" "}
                  {(200 - breakdown.totalUnits).toFixed(1)} units away from
                  losing Protected status!
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <p className="px-2 text-center text-[11px] text-zinc-400">
        Based on K-Electric / NEPRA Tariff A-1 residential slabs, FC surcharge,
        average FCA/QTA, 1.5% electricity duty, 18% GST &amp; Rs. 35 TV fee.
        Actual bills vary with monthly fuel adjustments.
      </p>
    </aside>
  );
}
