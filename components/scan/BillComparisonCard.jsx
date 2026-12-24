"use client";

import Link from "next/link";

function formatPKR(val) {
  if (val === null || val === undefined || !Number.isFinite(val)) {
    return "Not visible";
  }
  return `PKR ${Math.round(val).toLocaleString("en-PK")}`;
}

export default function BillComparisonCard({
  estimatedBill,
  appliancesCount,
  isComparing,
  comparisonData,
  compareError,
  onCompare,
}) {
  const hasSavedEstimate =
    estimatedBill && Number(estimatedBill.totalBill) > 0;

  return (
    <div className="mt-6 rounded-3xl border-2 border-yellow-300 bg-yellow-50/60 p-5 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-yellow-400 px-3 py-0.5 text-[11px] font-bold tracking-wide text-zinc-950 uppercase">
            Bill Comparison
          </span>
          <h3 className="mt-2 text-lg font-extrabold text-zinc-950">
            Estimated vs Actual Bill Compare Karein
          </h3>
          <p className="mt-0.5 text-xs text-zinc-600 sm:text-sm">
            {hasSavedEstimate
              ? `Bill page ka saved estimate: ${formatPKR(
                  estimatedBill.totalBill
                )} (${Number(estimatedBill.totalUnits || 0).toFixed(1)} kWh · ${appliancesCount} appliances)`
              : "Bill Estimator page se apna estimated bill laa kar current scanned bill ke saath compare karein."}
          </p>
        </div>

        {hasSavedEstimate ? (
          <button
            type="button"
            disabled={isComparing}
            onClick={onCompare}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-zinc-950 px-5 py-3 text-sm font-bold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
          >
            {isComparing ? (
              <>
                <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-yellow-400 border-t-transparent" />
                Comparing…
              </>
            ) : (
              <>
                <svg
                  className="h-4 w-4 text-yellow-400"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5" />
                </svg>
                {comparisonData
                  ? "Re-compare with Estimated Bill"
                  : "Compare with Estimated Bill"}
              </>
            )}
          </button>
        ) : (
          <Link
            href="/bill"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-yellow-400 px-5 py-2.5 text-xs font-bold text-zinc-950 shadow-sm transition-colors hover:bg-yellow-300"
          >
            Go to Bill Estimator →
          </Link>
        )}
      </div>

      {!hasSavedEstimate && (
        <p className="mt-3 rounded-xl border border-yellow-200 bg-white px-4 py-2.5 text-xs font-medium text-zinc-700">
          Abhi koi saved estimated bill nahi mila. Pehle{" "}
          <Link href="/bill" className="font-bold text-zinc-950 underline">
            Bill page
          </Link>{" "}
          par ja kar apne appliances select karein, phir yahan aakar compare
          karein.
        </p>
      )}

      {compareError && (
        <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-700">
          {compareError}
        </div>
      )}

      {/* AI Comparison Results */}
      {comparisonData && (
        <div className="mt-5 space-y-4 border-t border-yellow-200 pt-5">
          {/* Numeric Side-by-Side Comparison */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-2xl border border-yellow-200 bg-white p-4">
              <p className="text-[10px] font-bold tracking-wide text-zinc-500 uppercase">
                Estimated Bill (/bill)
              </p>
              <p className="mt-1 text-xl font-extrabold text-zinc-950">
                {formatPKR(comparisonData.numbers.estimatedAmount)}
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">
                {comparisonData.numbers.estimatedUnits} kWh
              </p>
            </div>

            <div className="rounded-2xl border border-yellow-200 bg-white p-4">
              <p className="text-[10px] font-bold tracking-wide text-zinc-500 uppercase">
                Scanned Actual Bill
              </p>
              <p className="mt-1 text-xl font-extrabold text-zinc-950">
                {formatPKR(comparisonData.numbers.actualAmount)}
              </p>
              <p className="mt-0.5 text-xs text-zinc-500">
                {comparisonData.numbers.actualUnits !== null
                  ? `${comparisonData.numbers.actualUnits} kWh`
                  : "Units not visible"}
              </p>
            </div>

            <div
              className={`rounded-2xl p-4 ${
                comparisonData.numbers.amountDiff > 0
                  ? "bg-zinc-950 text-white"
                  : comparisonData.numbers.amountDiff < 0
                  ? "bg-yellow-400 text-zinc-950"
                  : "border border-yellow-300 bg-yellow-100 text-zinc-950"
              }`}
            >
              <p
                className={`text-[10px] font-bold tracking-wide uppercase ${
                  comparisonData.numbers.amountDiff > 0
                    ? "text-zinc-400"
                    : "text-zinc-700"
                }`}
              >
                Difference (Actual - Est.)
              </p>
              <p className="mt-1 text-xl font-extrabold">
                {comparisonData.numbers.amountDiff !== null
                  ? `${comparisonData.numbers.amountDiff > 0 ? "+" : ""}${formatPKR(
                      comparisonData.numbers.amountDiff
                    )}`
                  : "N/A"}
              </p>
              <p
                className={`mt-0.5 text-xs font-medium ${
                  comparisonData.numbers.amountDiff > 0
                    ? "text-yellow-300"
                    : "text-zinc-800"
                }`}
              >
                {comparisonData.numbers.unitsDiff !== null
                  ? `${comparisonData.numbers.unitsDiff > 0 ? "+" : ""}${
                      comparisonData.numbers.unitsDiff
                    } kWh`
                  : "Units comparison unavailable"}
              </p>
            </div>
          </div>

          {/* Roman Urdu AI Explanation */}
          <div className="rounded-2xl border border-yellow-200 bg-white p-5">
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
                <h4 className="break-words text-sm font-extrabold text-zinc-950 sm:text-base">
                  {comparisonData.comparison.headline}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">
                  {comparisonData.comparison.summary}
                </p>
              </div>
            </div>

            {comparisonData.comparison.reasons.length > 0 && (
              <div className="mt-4 border-t border-yellow-100 pt-4">
                <p className="text-xs font-bold tracking-wide text-zinc-900 uppercase">
                  Farq Ki Wajoohaat
                </p>
                <ul className="mt-2 space-y-1.5">
                  {comparisonData.comparison.reasons.map((reason, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 sm:text-sm"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-yellow-400" />
                      <span>{reason}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {comparisonData.comparison.actionTips.length > 0 && (
              <div className="mt-4 border-t border-yellow-100 pt-4">
                <p className="text-xs font-bold tracking-wide text-zinc-900 uppercase">
                  Ab Kya Karein (Tips)
                </p>
                <ul className="mt-2 space-y-1.5">
                  {comparisonData.comparison.actionTips.map((tip, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-zinc-700 sm:text-sm"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-yellow-400 text-[10px] font-black text-zinc-950">
                        ✓
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
