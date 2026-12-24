import BillScanner from "@/components/scan/BillScanner";

export const metadata = {
  title: "Scan Bill — BattiAlert",
  description:
    "Upload or capture a photo of your electricity bill and let Gemini AI explain why it is high or low and how to reduce it.",
};

export default function ScanPage() {
  return (
    <section className="min-h-[75vh] bg-white">
      <BillScanner />
    </section>
  );
}
