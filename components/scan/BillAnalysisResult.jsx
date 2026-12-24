"use client";

function getLevelMeta(level) {
  switch (level) {
    case "high":
      return {
        label: "High Bill Detected",
        whyHeading: "Why Your Bill Is High (Wajoohaat)",
        wrapper: "border-zinc-950 bg-zinc-950 text-white",
        badge: "bg-yellow-400 text-zinc-950",
        sub: "text-zinc-300",
        statBg: "bg-zinc-900 border border-zinc-800 text-white",
        statLabel: "text-zinc-400",
        noteBg: "bg-zinc-800/90 border border-zinc-700 text-yellow-200",
      };
    case "low":
      return {
        label: "Low Bill",
        whyHeading: "Why Your Bill Is Low (Wajoohaat)",
        wrapper: "border-yellow-300 bg-yellow-100 text-zinc-950",
        badge: "bg-zinc-950 text-yellow-400",
        sub: "text-zinc-700",
        statBg: "bg-white border border-yellow-200 text-zinc-950",
        statLabel: "text-zinc-500",
        noteBg: "bg-white/90 border border-yellow-300 text-zinc-800",
      };
    case "normal":
      return {
        label: "Normal Range",
        whyHeading: "Why Your Bill Is Normal (Wajoohaat)",
        wrapper: "border-yellow-300 bg-yellow-400 text-zinc-950",
        badge: "bg-zinc-950 text-yellow-400",
        sub: "text-zinc-900/80",
        statBg: "bg-white/90 border border-yellow-300/60 text-zinc-950",
        statLabel: "text-zinc-600",
        noteBg: "bg-zinc-950/10 border border-zinc-950/20 text-zinc-950",
      };
    default:
      return {
        label: "Bill Review",
        whyHeading: "Bill Analysis (Wajoohaat)",
        wrapper: "border-yellow-200 bg-yellow-50 text-zinc-950",
        badge: "bg-zinc-950 text-yellow-400",
        sub: "text-zinc-600",
        statBg: "bg-white border border-yellow-200 text-zinc-950",
        statLabel: "text-zinc-500",
        noteBg: "bg-yellow-100 border border-yellow-300 text-zinc-900",
      };
  }
}

function getImpactBadge(impact) {
  if (impact === "High") {
    return "bg-zinc-950 text-yellow-400";
  }
  if (impact === "Medium") {
    return "bg-yellow-400 text-zinc-950";
  }
  return "bg-yellow-100 text-zinc-800 ring-1 ring-yellow-200";
}

export default function BillAnalysisResult({ result, modelUsed, onReset }) {
  if (!result) return null;

  if (!result.isElectricityBill) {
    return (
      <div className="mt-8 rounded-3xl border-2 border-dashed border-yellow-400 bg-yellow-50 p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-950 text-yellow-400">
          <svg
            className="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4M12 16h.01" />
          </svg>
        </div>
        <h2 className="text-xl font-extrabold text-zinc-950">
          Yeh electricity bill nahi lag raha
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-zinc-600">
          {result.levelSummary ||
            "Please apne bijli ke bill ki front side ki saaf tasveer upload karein."}
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-6 rounded-full bg-zinc-950 px-6 py-2.5 text-sm font-bold text-yellow-400 transition-colors hover:bg-zinc-800"
        >
          Try Another Photo
        </button>
      </div>
    );
  }

  const meta = getLevelMeta(result.billLevel);
  const findings = Array.isArray(result.keyFindings) ? result.keyFindings : [];
  const reasons = Array.isArray(result.whyHighOrLow) ? result.whyHighOrLow : [];
  const tips = Array.isArray(result.reductionTips) ? result.reductionTips : [];

  return (
    <div className="mt-8 space-y-6">
      {/* Main Verdict Banner */}
      <div
        className={`rounded-3xl border p-6 shadow-lg sm:p-7 ${meta.wrapper}`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold tracking-wide uppercase ${meta.badge}`}
          >
            <span className="h-2 w-2 rounded-full bg-yellow-400" />
            {meta.label}
          </span>
          <span className={`text-xs font-semibold ${meta.sub}`}>
            {result.provider || "Unknown"} · {result.billingMonth || "Not visible"}
          </span>
        </div>

        <h2 className="mt-4 break-words text-2xl font-extrabold tracking-tight sm:text-3xl">
          {result.totalAmountPKR || "Not visible"}
        </h2>
        <p className={`mt-2 max-w-2xl text-sm leading-relaxed ${meta.sub}`}>
          {result.levelSummary || "Bill analysis ready."}
        </p>

        {/* Extracted Front-Side Summary Stats */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Units Consumed", value: result.unitsConsumed || "Not visible" },
            { label: "Category", value: result.consumerCategory || "Not visible" },
            { label: "Due Date", value: result.dueDate || "Not visible" },
            { label: "Provider", value: result.provider || "Unknown" },
          ].map((stat) => (
            <div key={stat.label} className={`min-w-0 rounded-2xl p-3 ${meta.statBg}`}>
              <p
                className={`text-[10px] font-bold tracking-wide uppercase ${meta.statLabel}`}
              >
                {stat.label}
              </p>
              <p className="mt-0.5 break-words text-xs font-extrabold sm:text-sm">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {result.imageQualityNote && (
          <p className={`mt-4 rounded-xl px-3.5 py-2.5 text-xs font-medium ${meta.noteBg}`}>
            <strong>Photo Note:</strong> {result.imageQualityNote}
          </p>
        )}
      </div>

      {/* Key Readings & Charges */}
      {findings.length > 0 && (
        <div className="rounded-3xl border border-yellow-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-extrabold text-zinc-950">
            Key Details Read from Your Bill
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {findings.map((item, idx) => (
              <div
                key={`${item?.label || "finding"}-${idx}`}
                className="min-w-0 rounded-2xl border border-yellow-200/70 bg-yellow-50/50 p-4"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="text-[11px] font-bold tracking-wide text-zinc-600 uppercase">
                    {item?.label || "Detail"}
                  </span>
                  <span className="break-words text-sm font-extrabold text-zinc-950">
                    {item?.value || "Not visible"}
                  </span>
                </div>
                {item?.note && (
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                    {item.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Why Bill Is High or Low */}
      {reasons.length > 0 && (
        <div className="rounded-3xl border border-yellow-200 bg-white p-6 shadow-sm">
          <h3 className="flex items-center gap-2.5 text-base font-extrabold text-zinc-950">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-zinc-950 text-yellow-400">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
              </svg>
            </span>
            {meta.whyHeading}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {reasons.map((reason, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-yellow-400 ring-2 ring-yellow-200" />
                <span className="min-w-0 break-words">{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Actionable Tips to Reduce Bill */}
      {tips.length > 0 && (
        <div className="rounded-3xl border border-yellow-200 bg-yellow-50/60 p-6">
          <h3 className="text-base font-extrabold text-zinc-950">
            Bill Kam Karne Ke Liye Tips (Roman Urdu)
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {tips.map((tip, idx) => (
              <div
                key={`${tip?.title || "tip"}-${idx}`}
                className="min-w-0 rounded-2xl border border-yellow-200 bg-white p-4 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="break-words text-sm font-bold text-zinc-950">
                    {tip?.title || "Energy Tip"}
                  </h4>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${getImpactBadge(
                      tip?.impact
                    )}`}
                  >
                    {tip?.impact || "Quick Win"}
                  </span>
                </div>
                {tip?.description && (
                  <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                    {tip.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer Action */}
      <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-yellow-200 bg-white px-5 py-4 sm:flex-row">
        <p className="text-[11px] text-zinc-500">
          Analyzed by Gemini AI ({modelUsed || "vision model"}). Always verify
          exact amounts against your official utility bill.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="shrink-0 rounded-full bg-zinc-950 px-5 py-2 text-xs font-bold text-yellow-400 transition-colors hover:bg-zinc-800"
        >
          Scan Another Bill
        </button>
      </div>
    </div>
  );
}
