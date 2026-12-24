import BillCalculator from "@/components/bill/BillCalculator";

export const metadata = {
  title: "Bill Estimator — BattiAlert",
  description:
    "Select your appliances or add custom ones with power ratings and usage to estimate your monthly electricity bill.",
};

export default function BillPage() {
  return (
    <section className="min-h-[75vh] bg-white">
      <BillCalculator />
    </section>
  );
}
