export const APPLIANCE_CATEGORIES = [
  "Cooling",
  "Kitchen",
  "Lighting",
  "Laundry",
  "Electronics",
  "Water & Utility",
  "Custom",
];

export const DEFAULT_APPLIANCES = [
  {
    id: "inverter-ac-1-5t",
    name: "Inverter AC (1.5 Ton)",
    category: "Cooling",
    watts: 1500,
    hoursPerDay: 6,
    daysPerMonth: 30,
  },
  {
    id: "inverter-ac-1t",
    name: "Inverter AC (1 Ton)",
    category: "Cooling",
    watts: 1100,
    hoursPerDay: 6,
    daysPerMonth: 30,
  },
  {
    id: "ceiling-fan",
    name: "Ceiling Fan",
    category: "Cooling",
    watts: 75,
    hoursPerDay: 14,
    daysPerMonth: 30,
  },
  {
    id: "air-cooler",
    name: "Room Air Cooler",
    category: "Cooling",
    watts: 220,
    hoursPerDay: 8,
    daysPerMonth: 30,
  },
  {
    id: "refrigerator",
    name: "Refrigerator (Inverter)",
    category: "Kitchen",
    watts: 180,
    hoursPerDay: 12,
    daysPerMonth: 30,
  },
  {
    id: "deep-freezer",
    name: "Deep Freezer",
    category: "Kitchen",
    watts: 250,
    hoursPerDay: 10,
    daysPerMonth: 30,
  },
  {
    id: "microwave-oven",
    name: "Microwave Oven",
    category: "Kitchen",
    watts: 1200,
    hoursPerDay: 0.5,
    daysPerMonth: 30,
  },
  {
    id: "electric-kettle",
    name: "Electric Kettle",
    category: "Kitchen",
    watts: 1500,
    hoursPerDay: 0.4,
    daysPerMonth: 30,
  },
  {
    id: "led-bulb",
    name: "LED Bulb (12W)",
    category: "Lighting",
    watts: 12,
    hoursPerDay: 8,
    daysPerMonth: 30,
  },
  {
    id: "led-tube-light",
    name: "LED Tube Light (18W)",
    category: "Lighting",
    watts: 18,
    hoursPerDay: 8,
    daysPerMonth: 30,
  },
  {
    id: "washing-machine",
    name: "Washing Machine",
    category: "Laundry",
    watts: 500,
    hoursPerDay: 1.5,
    daysPerMonth: 12,
  },
  {
    id: "electric-iron",
    name: "Electric Iron",
    category: "Laundry",
    watts: 1200,
    hoursPerDay: 0.5,
    daysPerMonth: 20,
  },
  {
    id: "led-tv-43",
    name: 'LED TV (43")',
    category: "Electronics",
    watts: 80,
    hoursPerDay: 5,
    daysPerMonth: 30,
  },
  {
    id: "desktop-pc",
    name: "Desktop PC & Monitor",
    category: "Electronics",
    watts: 300,
    hoursPerDay: 6,
    daysPerMonth: 26,
  },
  {
    id: "laptop",
    name: "Laptop Charger",
    category: "Electronics",
    watts: 65,
    hoursPerDay: 6,
    daysPerMonth: 26,
  },
  {
    id: "wifi-router",
    name: "Wi-Fi Router",
    category: "Electronics",
    watts: 12,
    hoursPerDay: 24,
    daysPerMonth: 30,
  },
  {
    id: "water-motor",
    name: "Water Pump / Motor (1 HP)",
    category: "Water & Utility",
    watts: 750,
    hoursPerDay: 1,
    daysPerMonth: 30,
  },
  {
    id: "electric-geyser",
    name: "Electric Geyser",
    category: "Water & Utility",
    watts: 2000,
    hoursPerDay: 1.5,
    daysPerMonth: 30,
  },
  {
    id: "ups-charging",
    name: "UPS Battery Charging",
    category: "Water & Utility",
    watts: 350,
    hoursPerDay: 3,
    daysPerMonth: 30,
  },
];

// Sample progressive residential tariff slabs (PKR per kWh/unit) for estimation.
export const TARIFF_SLABS = [
  { label: "1 – 100 units", limit: 100, rate: 18 },
  { label: "101 – 200 units", limit: 200, rate: 24 },
  { label: "201 – 300 units", limit: 300, rate: 31 },
  { label: "301 – 400 units", limit: 400, rate: 38 },
  { label: "401 – 500 units", limit: 500, rate: 44 },
  { label: "501+ units", limit: Infinity, rate: 52 },
];

export const ESTIMATED_TAX_RATE = 0.18;

export const INITIAL_STARTER_ITEMS = [
  {
    uid: "starter-fan",
    name: "Ceiling Fan",
    category: "Cooling",
    watts: 75,
    quantity: 3,
    hoursPerDay: 14,
    daysPerMonth: 30,
  },
  {
    uid: "starter-fridge",
    name: "Refrigerator (Inverter)",
    category: "Kitchen",
    watts: 180,
    quantity: 1,
    hoursPerDay: 12,
    daysPerMonth: 30,
  },
  {
    uid: "starter-bulb",
    name: "LED Bulb (12W)",
    category: "Lighting",
    watts: 12,
    quantity: 6,
    hoursPerDay: 8,
    daysPerMonth: 30,
  },
];

export function calculateUnits(item) {
  const watts = Number(item.watts) || 0;
  const quantity = Number(item.quantity) || 0;
  const hoursPerDay = Number(item.hoursPerDay) || 0;
  const daysPerMonth = Number(item.daysPerMonth) || 0;
  return (watts * quantity * hoursPerDay * daysPerMonth) / 1000;
}

export function calculateBillBreakdown(totalUnits) {
  let remaining = Math.max(0, totalUnits);
  let prevLimit = 0;
  let baseCost = 0;
  let highestSlab = TARIFF_SLABS[0];
  const slabDetails = [];

  for (const slab of TARIFF_SLABS) {
    if (remaining <= 0) break;
    const width = slab.limit === Infinity ? remaining : slab.limit - prevLimit;
    const unitsInSlab = Math.min(remaining, width);
    const cost = unitsInSlab * slab.rate;

    baseCost += cost;
    highestSlab = slab;
    slabDetails.push({
      label: slab.label,
      units: unitsInSlab,
      rate: slab.rate,
      cost,
    });

    remaining -= unitsInSlab;
    prevLimit = slab.limit;
  }

  const estimatedTaxes = baseCost * ESTIMATED_TAX_RATE;
  const totalBill = baseCost + estimatedTaxes;
  const averageRate = totalUnits > 0 ? baseCost / totalUnits : 0;

  return {
    totalUnits,
    baseCost,
    estimatedTaxes,
    totalBill,
    averageRate,
    highestSlab,
    slabDetails,
  };
}
