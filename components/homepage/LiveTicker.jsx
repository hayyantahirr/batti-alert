const ITEMS = [
  "Upcoming Load Shedding Alerts",
  "AI Billing Pattern Detection",
  "Smart Energy Choices",
  "Instant Bill Scanning",
  "Outage Schedule Tracking",
  "Usage Spike Warnings",
];

export default function LiveTicker() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div
      className="overflow-hidden border-y border-yellow-500/30 bg-yellow-400 py-3"
      aria-label="BattiAlert highlights"
    >
      <div className="animate-marquee flex w-max items-center gap-8 whitespace-nowrap">
        {repeated.map((item, idx) => (
          <div
            key={`${item}-${idx}`}
            className="flex items-center gap-3 text-sm font-bold tracking-wide text-zinc-950 uppercase"
          >
            <svg
              className="h-4 w-4 shrink-0"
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
