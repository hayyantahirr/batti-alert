import Reveal from "./Reveal";

const STEPS = [
  {
    number: "01",
    title: "Select Your Karachi Area",
    description:
      "Pick your block from 18 Karachi areas to see outage days on the 7-day calendar, watch the live countdown, and add cuts to Google Calendar.",
  },
  {
    number: "02",
    title: "Estimate With Real Slabs",
    description:
      "Add preset or custom appliances with watts, hours, and days used. BattiAlert calculates Protected/Unprotected Tariff A-1 bills with taxes.",
  },
  {
    number: "03",
    title: "Scan & Compare with Gemini AI",
    description:
      "Upload or photograph your bill's front side. Get Roman Urdu explanations, reduction tips, and a side-by-side check against your estimate.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="border-t border-yellow-100 bg-yellow-50/30 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-yellow-300 bg-yellow-100 px-3.5 py-1 text-xs font-bold tracking-wide text-zinc-900 uppercase">
              How It Works
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
              Three simple steps to smarter power
            </h2>
          </div>
        </Reveal>

        <div className="relative mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {/* Connector Line on Desktop */}
          <div
            aria-hidden="true"
            className="absolute left-16 right-16 top-7 hidden h-0.5 bg-gradient-to-r from-yellow-300 via-zinc-950 to-yellow-300 opacity-30 md:block"
          />

          {STEPS.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 110}>
              <div className="relative flex h-full flex-col items-start rounded-3xl border border-yellow-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400 hover:shadow-md hover:shadow-yellow-200/40 md:items-center md:text-center">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-950 text-lg font-extrabold text-yellow-400 shadow-sm">
                  {step.number}
                </div>
                <h3 className="mt-5 text-lg font-extrabold text-zinc-950">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  {step.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
