import Reveal from "./Reveal";

const STEPS = [
  {
    number: "01",
    title: "Check Upcoming Schedule",
    description:
      "Track load-shedding timings and receive timely alerts before power cuts affect your day.",
  },
  {
    number: "02",
    title: "Scan & Analyze Your Bill",
    description:
      "Upload or scan your electricity bill so AI can decode your units, charges, and monthly habits.",
  },
  {
    number: "03",
    title: "Make Smart Choices",
    description:
      "Act on clear AI insights to dodge peak tariffs, manage outages better, and cut unnecessary costs.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full bg-yellow-100 px-3.5 py-1 text-xs font-bold tracking-wide text-zinc-900 uppercase">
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
            className="absolute left-16 right-16 top-7 hidden h-0.5 bg-gradient-to-r from-yellow-200 via-yellow-400 to-yellow-200 md:block"
          />

          {STEPS.map((step, idx) => (
            <Reveal key={step.number} delay={idx * 110}>
              <div className="relative flex flex-col items-start rounded-3xl border border-yellow-100 bg-white p-6 transition-all duration-300 hover:border-yellow-300 hover:bg-yellow-50/40 md:items-center md:text-center">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-yellow-400 text-lg font-extrabold text-zinc-950 shadow-sm shadow-yellow-300/70">
                  {step.number}
                </div>
                <h3 className="mt-5 text-lg font-bold text-zinc-950">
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
