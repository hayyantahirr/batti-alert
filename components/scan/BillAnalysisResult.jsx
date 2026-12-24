"use client";

function getLevelMeta(level) {
  switch (level) {
    case "high":
      return {
        label: "High Bill Detected",
        wrapper: "border-zinc-950 bg-zinc-950 text-white",
        badge: "bg-yellow-400 text-zinc-950",
        sub: "text-zinc-300",
        statBg: "bg-zinc-800/90 text-white",
        statLabel: "text-zinc-400",
      };
    case "low":
      return {
        label: "Low Bill",
        wrapper: "border-yellow-300 bg-yellow-100 text-zinc-950",
        badge: "bg-white text-zinc-950",
        sub: "text-zinc-700",
        statBg: "bg-white/90 text-zinc-950",
        statLabel: "text-zinc-500",
      };
    case "normal":
      return {
        label: "Normal Range",
        wrapper: "border-yellow-300 bg-yellow-400 text-zinc-950",
        badge: "bg-white text-zinc-950",
        sub: "text-zinc-900/80",
        statBg: "bg-white/85 text-zinc-950",
        statLabel: "text-zinc-600",
      };
    default:
      return {
        label: "Bill Review",
        wrapper: "border-yellow-200 bg-yellow-50 text-zinc-950",
        badge: "bg-yellow-300 text-zinc-950",
        sub: "text-zinc-600",
        statBg: "bg-white text-zinc-950",
        statLabel: "text-zinc-500",
      };
  }
}

function getImpactBadge(impact) {
  if (impact === "High") {
    return "bg-zinc-950 text-yellow-300";
  }
  if (impact === "Medium") {
    return "bg-yellow-400 text-zinc-950";
  }
  return "bg-yellow-100 text-zinc-800";
}

export default function BillAnalysisResult({ result, modelUsed, onReset }) {
  if (!result) return null;

  if (!result.isElectricityBill) {
    return (
      <div className="mt-8 rounded-3xl border-2 border-dashed border-yellow-400 bg-yellow-50 p-8 text-center">
        <h2 className="text-xl font-extrabold text-zinc-950">
          This doesn&apos;t look like an electricity bill
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-zinc-600">
          {result.levelSummary ||
            "Please upload or capture a clear photo of the front side of your electricity bill."}
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-6 rounded-full bg-zinc-950 px-6 py-2.5 text-sm font-bold text-white transition-colors hover:bg-zinc-800"
        >
          Try Another Photo
        </button>
      </div>
    );
  }

  const meta = getLevelMeta(result.billLevel);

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
            <span className="h-2 w-2 rounded-full bg-yellow-500" />
            {meta.label}
          </span>
          <span className={`text-xs font-semibold ${meta.sub}`}>
            {result.provider} · {result.billingMonth}
          </span>
        </div>

        <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
          {result.totalAmountPKR}
        </h2>
        <p className={`mt-2 max-w-2xl text-sm leading-relaxed ${meta.sub}`}>
          {result.levelSummary}
        </p>

        {/* Extracted Front-Side Summary Stats */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Units Consumed", value: result.unitsConsumed },
            { label: "Category", value: result.consumerCategory },
            { label: "Due Date", value: result.dueDate },
            { label: "Provider", value: result.provider },
          ].map((stat) => (
            <div key={stat.label} className={`rounded-2xl p-3 ${meta.statBg}`}>
              <p
                className={`text-[10px] font-bold tracking-wide uppercase ${meta.statLabel}`}
              >
                {stat.label}
              </p>
              <p className="mt-0.5 truncate text-xs font-extrabold sm:text-sm">
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {result.imageQualityNote && (
          <p className="mt-4 rounded-xl bg-white/15 px-3.5 py-2 text-xs font-medium">
            Note: {result.imageQualityNote}
          </p>
        )}
      </div>

      {/* Key Readings & Charges */}
      {result.keyFindings.length > 0 && (
        <div className="rounded-3xl border border-yellow-200 bg-white p-6 shadow-sm">
          <h3 className="text-base font-extrabold text-zinc-950">
            Key Details Read from Your Bill
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {result.keyFindings.map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="rounded-2xl border border-yellow-100 bg-yellow-50/50 p-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-bold text-zinc-600 uppercase">
                    {item.label}
                  </span>
                  <span className="text-sm font-extrabold text-zinc-950">
                    {item.value}
                  </span>
                </div>
                {item.note && (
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
      {result.whyHighOrLow.length > 0 && (
        <div className="rounded-3xl border border-yellow-200 bg-white p-6 shadow-sm">
          <h3 className="flex items-center gap-2 text-base font-extrabold text-zinc-950">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-yellow-400 text-xs font-black text-zinc-950">
              AI
            </span>
            Why Your Bill Is {result.billLevel === "low" ? "Low" : result.billLevel === "high" ? "High" : "At This Level"}
          </h3>
          <ul className="mt-4 space-y-2.5">
            {result.whyHighOrLow.map((reason, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-yellow-400" />
                <span>{reason}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Actionable Tips to Reduce Bill */}
      {result.reductionTips.length > 0 && (
        <div className="rounded-3xl border border-yellow-200 bg-yellow-50/60 p-6">
          <h3 className="text-base font-extrabold text-zinc-950">
            Changes You Can Make to Reduce Your Bill
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {result.reductionTips.map((tip, idx) => (
              <div
                key={`${tip.title}-${idx}`}
                className="rounded-2xl border border-yellow-200 bg-white p-4 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <h4 className="text-sm font-bold text-zinc-950">
                    {tip.title}
                  </h4>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${getImpactBadge(
                      tip.impact
                    )}`}
                  >
                    {tip.impact}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">
                  {tip.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Footer Action */}
      <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-yellow-100 bg-white px-5 py-4 sm:flex-row">
        <p className="text-[11px] text-zinc-400">
          Analyzed by Gemini AI ({modelUsed || "vision model"}). Always verify
          exact amounts against your official utility bill.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="shrink-0 rounded-full bg-zinc-950 px-5 py-2 text-xs font-bold text-white transition-colors hover:bg-zinc-800"
        >
          Scan Another Bill
        </button>
      </div>
    </div>
  );
}
