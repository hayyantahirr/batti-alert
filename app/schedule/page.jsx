import ScheduleViewer from "@/components/schedule/ScheduleViewer";

export const metadata = {
  title: "Load Shedding Schedule — BattiAlert",
  description:
    "Select your Karachi area to check upcoming daytime and evening load shedding timings.",
};

export default function SchedulePage() {
  return (
    <section className="min-h-[75vh] bg-white">
      <ScheduleViewer />
    </section>
  );
}
