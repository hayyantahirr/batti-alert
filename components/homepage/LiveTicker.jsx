const ITEMS = [
  "18 Karachi Areas Tracked",
  "Live Outage Countdown Timer",
  "Add to Google Calendar",
  "NEPRA Tariff A-1 Slabs",
  "18% GST & 1.5% Duty Calculated",
  "19+ Preset & Custom Appliances",
  "Gemini AI Bill Scanning",
  "Roman Urdu Insights & Tips",
  "Estimated vs Actual Comparison",
];

export default function LiveTicker() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      className="overflow-hidden border-y border-zinc-800 bg-zinc-950 py-3"
      aria-label="BattiAlert live features"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-3 text-xs font-bold tracking-wider text-yellow-400 uppercase sm:text-sm"
          >
            <svg
              className="h-3.5 w-3.5 shrink-0 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
            </svg>
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
