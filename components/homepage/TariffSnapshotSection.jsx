import Link from "next/link";
import Reveal from "./Reveal";
import {
  PROTECTED_SLABS,
  TARIFF_FEES,
  UNPROTECTED_SLABS,
} from "@/dataset/bill/appliances";

export default function TariffSnapshotSection() {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-zinc-950 px-3.5 py-1 text-xs font-bold tracking-wide text-yellow-400 uppercase">
                Live Tariff Snapshot
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
                Transparent Tariff A-1 rates built right in
              </h2>
              <p className="mt-2.5 text-sm text-zinc-600 sm:text-base">
                The exact same slabs, fixed charges, and statutory taxes power
                our Bill Estimator — so your estimate matches reality closely.
              </p>
            </div>
            <Link
              href="/bill"
              className="shrink-0 rounded-full border-2 border-zinc-950 bg-white px-5 py-2.5 text-xs font-extrabold text-zinc-950 transition-all hover:bg-zinc-950 hover:text-yellow-400"
            >
              Calculate My Bill →
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Unprotected Slabs Table */}
          <Reveal delay={60} className="lg:col-span-7">
            <div className="h-full overflow-hidden rounded-3xl border border-yellow-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-yellow-100 bg-yellow-50/70 px-5 py-4">
                <h3 className="text-sm font-extrabold text-zinc-950">
                  Unprotected Residential Slabs
                </h3>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-zinc-700 ring-1 ring-yellow-200">
                  PKR / kWh
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead className="border-b border-yellow-100 text-[11px] font-bold tracking-wide text-zinc-500 uppercase">
                    <tr>
                      <th className="px-5 py-3">Units Slab</th>
                      <th className="px-5 py-3">Rate / Unit</th>
                      <th className="px-5 py-3 text-right">Fixed Charge</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-yellow-100/70">
                    {UNPROTECTED_SLABS.map((slab) => (
                      <tr
                        key={slab.label}
                        className="transition-colors hover:bg-yellow-50/50"
                      >
                        <td className="px-5 py-2.5 font-semibold text-zinc-800">
                          {slab.label}
                        </td>
                        <td className="px-5 py-2.5 font-extrabold text-zinc-950">
                          Rs. {slab.rate.toFixed(2)}
                        </td>
                        <td className="px-5 py-2.5 text-right font-semibold text-zinc-600">
                          Rs. {slab.fixedCharge}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>

          {/* Protected Slabs + Taxes & Surcharges */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={120}>
              <div className="rounded-3xl border border-yellow-300 bg-yellow-400 p-5 text-zinc-950 shadow-md shadow-yellow-200/60">
                <h3 className="text-sm font-extrabold">
                  Protected Category (≤200 units for 6 mo)
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {PROTECTED_SLABS.map((slab) => (
                    <div
                      key={slab.label}
                      className="rounded-2xl bg-white/90 p-3.5"
                    >
                      <p className="text-[11px] font-bold text-zinc-500">
                        {slab.label}
                      </p>
                      <p className="mt-1 text-xl font-extrabold text-zinc-950">
                        Rs. {slab.rate.toFixed(2)}
                      </p>
                      <p className="text-[10px] font-semibold text-zinc-600">
                        Fixed charge: Rs. 0
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="rounded-3xl border border-zinc-800 bg-zinc-950 p-5 text-white">
                <h3 className="text-sm font-extrabold text-yellow-400">
                  Surcharges, Adjustments &amp; Taxes
                </h3>
                <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                  {[
                    {
                      label: "FC Surcharge",
                      value: `Rs. ${TARIFF_FEES.fcSurchargePerUnit}/u`,
                    },
                    {
                      label: "FCA (avg)",
                      value: `Rs. ${TARIFF_FEES.fcaPerUnit}/u`,
                    },
                    {
                      label: "QTA (avg)",
                      value: `Rs. ${TARIFF_FEES.qtaPerUnit}/u`,
                    },
                    {
                      label: "Electricity Duty",
                      value: `${TARIFF_FEES.electricityDutyRate * 100}%`,
                    },
                    {
                      label: "GST",
                      value: `${Math.round(TARIFF_FEES.gstRate * 100)}%`,
                    },
                    {
                      label: "PTV TV Fee",
                      value: `Rs. ${TARIFF_FEES.tvFee}`,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-2.5"
                    >
                      <p className="text-[10px] font-semibold text-zinc-400 uppercase">
                        {item.label}
                      </p>
                      <p className="mt-0.5 text-sm font-extrabold text-white">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] text-zinc-400">
                  Non-filer WHT: {TARIFF_FEES.nonFilerWhtRate * 100}% on bills
                  above Rs.{" "}
                  {TARIFF_FEES.nonFilerWhtThreshold.toLocaleString("en-PK")}.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
