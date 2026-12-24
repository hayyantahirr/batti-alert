// Dummy load-shedding timings for Karachi areas.
// activeDays defines which days of the week have scheduled load shedding.
// startHour / endHour use 24-hour format (e.g., 14 = 2:00 PM, 16 = 4:00 PM) for the visual day timeline.

export const LOAD_SHEDDING_SCHEDULE = {
  "north-nazimabad-block-1": {
    category: "Medium Loss",
    totalHoursPerDay: "4 hrs",
    activeDays: ["Monday", "Wednesday", "Friday"],
    daysLabel: "Mon, Wed & Fri",
    slots: [
      {
        label: "Afternoon Window",
        time: "2:00 PM – 4:00 PM",
        startHour: 14,
        endHour: 16,
        duration: "2 hrs",
        period: "Daytime",
      },
      {
        label: "Late Evening Window",
        time: "9:00 PM – 11:00 PM",
        startHour: 21,
        endHour: 23,
        duration: "2 hrs",
        period: "Evening",
      },
    ],
    aiTip:
      "Charge UPS, phones, and laptops before 1:30 PM to stay covered through the afternoon outage window.",
  },
  "north-nazimabad-block-2": {
    category: "Medium Loss",
    totalHoursPerDay: "4 hrs",
    activeDays: ["Tuesday", "Thursday", "Saturday"],
    daysLabel: "Tue, Thu & Sat",
    slots: [
      {
        label: "Midday Window",
        time: "12:00 PM – 2:00 PM",
        startHour: 12,
        endHour: 14,
        duration: "2 hrs",
        period: "Daytime",
      },
      {
        label: "Night Window",
        time: "8:00 PM – 10:00 PM",
        startHour: 20,
        endHour: 22,
        duration: "2 hrs",
        period: "Evening",
      },
    ],
    aiTip:
      "Finish high-power tasks like laundry or ironing before 11:30 AM to avoid delays during the midday cut.",
  },
  "north-nazimabad-block-3": {
    category: "High Loss",
    totalHoursPerDay: "6 hrs",
    activeDays: ["Monday", "Tuesday", "Thursday", "Saturday"],
    daysLabel: "Mon, Tue, Thu & Sat",
    slots: [
      {
        label: "Morning Window",
        time: "8:00 AM – 10:00 AM",
        startHour: 8,
        endHour: 10,
        duration: "2 hrs",
        period: "Daytime",
      },
      {
        label: "Afternoon Window",
        time: "2:30 PM – 4:30 PM",
        startHour: 14.5,
        endHour: 16.5,
        duration: "2 hrs",
        period: "Daytime",
      },
      {
        label: "Evening Window",
        time: "8:30 PM – 10:30 PM",
        startHour: 20.5,
        endHour: 22.5,
        duration: "2 hrs",
        period: "Evening",
      },
    ],
    aiTip:
      "With three outage blocks today, keeping refrigerators closed during the 2:30–4:30 PM window helps preserve cooling.",
  },
  "north-nazimabad-block-h": {
    category: "Low Loss",
    totalHoursPerDay: "2 hrs",
    activeDays: ["Wednesday", "Saturday"],
    daysLabel: "Wed & Sat",
    slots: [
      {
        label: "Afternoon Window",
        time: "3:00 PM – 5:00 PM",
        startHour: 15,
        endHour: 17,
        duration: "2 hrs",
        period: "Daytime",
      },
    ],
    aiTip:
      "Only one daytime window scheduled. Ideal slot to schedule backup battery maintenance right after 5:00 PM.",
  },
  "gulshan-e-iqbal-block-4": {
    category: "Medium Loss",
    totalHoursPerDay: "4 hrs",
    activeDays: ["Monday", "Wednesday", "Friday"],
    daysLabel: "Mon, Wed & Fri",
    slots: [
      {
        label: "Midday Window",
        time: "1:00 PM – 3:00 PM",
        startHour: 13,
        endHour: 15,
        duration: "2 hrs",
        period: "Daytime",
      },
      {
        label: "Evening Window",
        time: "7:00 PM – 9:00 PM",
        startHour: 19,
        endHour: 21,
        duration: "2 hrs",
        period: "Evening",
      },
    ],
    aiTip:
      "Shift water motor and iron usage to morning hours (9 AM – 12 PM) to reduce peak evening load on your meter.",
  },
  "gulshan-e-iqbal-block-7": {
    category: "Low Loss",
    totalHoursPerDay: "2 hrs",
    activeDays: ["Tuesday", "Friday"],
    daysLabel: "Tue & Fri",
    slots: [
      {
        label: "Morning Window",
        time: "10:00 AM – 12:00 PM",
        startHour: 10,
        endHour: 12,
        duration: "2 hrs",
        period: "Daytime",
      },
    ],
    aiTip:
      "Low outage frequency in Block 7. Keep AC thermostats at 26°C in the afternoon to keep your bill steady.",
  },
  "gulshan-e-iqbal-block-13d": {
    category: "High Loss",
    totalHoursPerDay: "6 hrs",
    activeDays: ["Monday", "Wednesday", "Thursday", "Sunday"],
    daysLabel: "Mon, Wed, Thu & Sun",
    slots: [
      {
        label: "Morning Window",
        time: "9:00 AM – 11:00 AM",
        startHour: 9,
        endHour: 11,
        duration: "2 hrs",
        period: "Daytime",
      },
      {
        label: "Afternoon Window",
        time: "3:00 PM – 5:00 PM",
        startHour: 15,
        endHour: 17,
        duration: "2 hrs",
        period: "Daytime",
      },
      {
        label: "Night Window",
        time: "10:00 PM – 12:00 AM",
        startHour: 22,
        endHour: 24,
        duration: "2 hrs",
        period: "Evening",
      },
    ],
    aiTip:
      "Two daytime cuts detected. Plan backup charging between 11:30 AM and 2:30 PM for full battery coverage.",
  },
  "gulistan-e-jauhar-block-12": {
    category: "High Loss",
    totalHoursPerDay: "6 hrs",
    activeDays: ["Monday", "Tuesday", "Friday", "Saturday"],
    daysLabel: "Mon, Tue, Fri & Sat",
    slots: [
      {
        label: "Morning Window",
        time: "7:30 AM – 9:30 AM",
        startHour: 7.5,
        endHour: 9.5,
        duration: "2 hrs",
        period: "Daytime",
      },
      {
        label: "Afternoon Window",
        time: "2:00 PM – 4:00 PM",
        startHour: 14,
        endHour: 16,
        duration: "2 hrs",
        period: "Daytime",
      },
      {
        label: "Night Window",
        time: "9:30 PM – 11:30 PM",
        startHour: 21.5,
        endHour: 23.5,
        duration: "2 hrs",
        period: "Evening",
      },
    ],
    aiTip:
      "Run heavy appliances during 10:00 AM – 1:30 PM when supply is steady and voltage stays balanced.",
  },
  "gulistan-e-jauhar-block-15": {
    category: "Medium Loss",
    totalHoursPerDay: "4 hrs",
    activeDays: ["Tuesday", "Thursday", "Sunday"],
    daysLabel: "Tue, Thu & Sun",
    slots: [
      {
        label: "Afternoon Window",
        time: "1:30 PM – 3:30 PM",
        startHour: 13.5,
        endHour: 15.5,
        duration: "2 hrs",
        period: "Daytime",
      },
      {
        label: "Evening Window",
        time: "8:00 PM – 10:00 PM",
        startHour: 20,
        endHour: 22,
        duration: "2 hrs",
        period: "Evening",
      },
    ],
    aiTip:
      "Switching off standby electronics before 1:30 PM can shave small recurring spikes off your monthly units.",
  },
  "fb-area-block-10": {
    category: "Medium Loss",
    totalHoursPerDay: "4 hrs",
    activeDays: ["Monday", "Thursday", "Saturday"],
    daysLabel: "Mon, Thu & Sat",
    slots: [
      {
        label: "Afternoon Window",
        time: "2:00 PM – 4:00 PM",
        startHour: 14,
        endHour: 16,
        duration: "2 hrs",
        period: "Daytime",
      },
      {
        label: "Night Window",
        time: "10:00 PM – 12:00 AM",
        startHour: 22,
        endHour: 24,
        duration: "2 hrs",
        period: "Evening",
      },
    ],
    aiTip:
      "Top up inverter batteries right after 4:00 PM so they are ready ahead of the night outage window.",
  },
  "fb-area-block-16": {
    category: "Low Loss",
    totalHoursPerDay: "2 hrs",
    activeDays: ["Wednesday", "Sunday"],
    daysLabel: "Wed & Sun",
    slots: [
      {
        label: "Midday Window",
        time: "11:00 AM – 1:00 PM",
        startHour: 11,
        endHour: 13,
        duration: "2 hrs",
        period: "Daytime",
      },
    ],
    aiTip:
      "Short midday break only. Consider scheduling high-draw tasks later in the evening after peak tariff hours.",
  },
  "pechs-block-2": {
    category: "Low Loss",
    totalHoursPerDay: "2 hrs",
    activeDays: ["Tuesday", "Friday"],
    daysLabel: "Tue & Fri",
    slots: [
      {
        label: "Afternoon Window",
        time: "4:00 PM – 6:00 PM",
        startHour: 16,
        endHour: 18,
        duration: "2 hrs",
        period: "Daytime",
      },
    ],
    aiTip:
      "Pre-cool rooms slightly before 4:00 PM and keep curtains drawn to stay comfortable through the 2-hour cut.",
  },
  "pechs-block-6": {
    category: "Exempt / Minimal",
    totalHoursPerDay: "1 hr",
    activeDays: ["Wednesday"],
    daysLabel: "Wed only (Maintenance)",
    slots: [
      {
        label: "Morning Maintenance",
        time: "9:00 AM – 10:00 AM",
        startHour: 9,
        endHour: 10,
        duration: "1 hr",
        period: "Daytime",
      },
    ],
    aiTip:
      "PECHS Block 6 has minimal scheduled cuts. Focus on tracking peak-hour unit consumption in the Bill tab.",
  },
  "clifton-block-5": {
    category: "Exempt / Minimal",
    totalHoursPerDay: "1 hr",
    activeDays: ["Tuesday", "Friday"],
    daysLabel: "Tue & Fri (Routine)",
    slots: [
      {
        label: "Late Morning Check",
        time: "11:00 AM – 12:00 PM",
        startHour: 11,
        endHour: 12,
        duration: "1 hr",
        period: "Daytime",
      },
    ],
    aiTip:
      "Minimal load shedding scheduled. Scan your latest bill to check if evening AC usage is pushing you to a higher slab.",
  },
  "dha-phase-6": {
    category: "Exempt / Minimal",
    totalHoursPerDay: "0 – 1 hr",
    activeDays: ["Thursday"],
    daysLabel: "Thu only (Routine notice)",
    slots: [
      {
        label: "Routine Feeder Slot",
        time: "10:30 AM – 11:30 AM",
        startHour: 10.5,
        endHour: 11.5,
        duration: "1 hr",
        period: "Daytime",
      },
    ],
    aiTip:
      "Very low outage risk. Optimizing off-peak appliance schedules can still cut your monthly electricity bill significantly.",
  },
  "malir-cantt": {
    category: "Low Loss",
    totalHoursPerDay: "2 hrs",
    activeDays: ["Monday", "Thursday"],
    daysLabel: "Mon & Thu",
    slots: [
      {
        label: "Afternoon Window",
        time: "2:00 PM – 4:00 PM",
        startHour: 14,
        endHour: 16,
        duration: "2 hrs",
        period: "Daytime",
      },
    ],
    aiTip:
      "Only one 2-hour daytime interruption. Run laundry and water pumping before 1:00 PM.",
  },
  "korangi-crossing": {
    category: "High Loss",
    totalHoursPerDay: "6 hrs",
    activeDays: ["Monday", "Tuesday", "Wednesday", "Friday", "Saturday"],
    daysLabel: "Mon, Tue, Wed, Fri & Sat",
    slots: [
      {
        label: "Morning Window",
        time: "8:00 AM – 10:00 AM",
        startHour: 8,
        endHour: 10,
        duration: "2 hrs",
        period: "Daytime",
      },
      {
        label: "Afternoon Window",
        time: "1:00 PM – 3:00 PM",
        startHour: 13,
        endHour: 15,
        duration: "2 hrs",
        period: "Daytime",
      },
      {
        label: "Evening Window",
        time: "7:00 PM – 9:00 PM",
        startHour: 19,
        endHour: 21,
        duration: "2 hrs",
        period: "Evening",
      },
    ],
    aiTip:
      "Plan backups carefully around the 1:00–3:00 PM and 7:00–9:00 PM windows to avoid deep battery discharge.",
  },
  "saddar-town": {
    category: "Medium Loss",
    totalHoursPerDay: "3 hrs",
    activeDays: ["Monday", "Wednesday", "Saturday"],
    daysLabel: "Mon, Wed & Sat",
    slots: [
      {
        label: "Midday Window",
        time: "12:30 PM – 2:00 PM",
        startHour: 12.5,
        endHour: 14,
        duration: "1.5 hrs",
        period: "Daytime",
      },
      {
        label: "Afternoon Window",
        time: "4:30 PM – 6:00 PM",
        startHour: 16.5,
        endHour: 18,
        duration: "1.5 hrs",
        period: "Daytime",
      },
    ],
    aiTip:
      "Both scheduled breaks occur during the day—keep evening commercial/home loads staggered after 6:00 PM.",
  },
};
