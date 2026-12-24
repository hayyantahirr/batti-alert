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

// K-Electric / NEPRA Tariff A-1 Residential Rates (Pakistan Uniform Tariff)
export const PROTECTED_SLABS = [
  { label: "1 – 100 units", limit: 100, rate: 10.54, fixedCharge: 0 },
  { label: "101 – 200 units", limit: 200, rate: 13.01, fixedCharge: 0 },
];

export const UNPROTECTED_SLABS = [
  { label: "1 – 100 units", limit: 100, rate: 22.44, fixedCharge: 275 },
  { label: "101 – 200 units", limit: 200, rate: 28.91, fixedCharge: 300 },
  { label: "201 – 300 units", limit: 300, rate: 33.1, fixedCharge: 350 },
  { label: "301 – 400 units", limit: 400, rate: 36.46, fixedCharge: 400 },
  { label: "401 – 500 units", limit: 500, rate: 38.95, fixedCharge: 500 },
  { label: "501 – 600 units", limit: 600, rate: 40.22, fixedCharge: 675 },
  { label: "601 – 700 units", limit: 700, rate: 41.85, fixedCharge: 675 },
  { label: "Above 700 units", limit: Infinity, rate: 47.2, fixedCharge: 675 },
];

// Regulatory adjustments, surcharges & statutory taxes (Tariff A-1 Residential)
export const TARIFF_FEES = {
  fcSurchargePerUnit: 3.23, // Financing Cost Surcharge (PKR/kWh)
  fcaPerUnit: 2.86, // Fuel Charges Adjustment avg (PKR/kWh)
  qtaPerUnit: 1.19, // Quarterly Tariff Adjustment avg (PKR/kWh)
  electricityDutyRate: 0.015, // 1.5% of variable energy charges
  gstRate: 0.18, // 18% General Sales Tax
  tvFee: 35, // Fixed statutory PTV fee (PKR)
  nonFilerWhtThreshold: 25000, // Section 235 WHT threshold (PKR)
  nonFilerWhtRate: 0.075, // 7.5% withholding tax for non-filers above Rs. 25,000
};

export function calculateUnits(item) {
  const watts = Number(item.watts) || 0;
  const quantity = Number(item.quantity) || 0;
  const hoursPerDay = Number(item.hoursPerDay) || 0;
  const daysPerMonth = Number(item.daysPerMonth) || 0;
  return (watts * quantity * hoursPerDay * daysPerMonth) / 1000;
}

export function calculateBillBreakdown(
  totalUnits,
  { isProtected = false, isFiler = true } = {}
) {
  const units = Math.max(0, totalUnits);

  if (units === 0) {
    return {
      totalUnits: 0,
      effectiveCategory: isProtected ? "Protected" : "Unprotected",
      protectedLost: false,
      energyCharge: 0,
      fixedCharge: 0,
      fcSurcharge: 0,
      fcaAdjustment: 0,
      qtaAdjustment: 0,
      electricityDuty: 0,
      gst: 0,
      tvFee: 0,
      incomeTax: 0,
      totalBill: 0,
      averageRate: 0,
      highestSlab: { label: "—", rate: 0, fixedCharge: 0 },
      slabDetails: [],
    };
  }

  // Protected consumers lose protected status if monthly usage crosses 200 units
  const protectedApplied = isProtected && units <= 200;
  const protectedLost = isProtected && units > 200;
  const slabs = protectedApplied ? PROTECTED_SLABS : UNPROTECTED_SLABS;

  let remaining = units;
  let prevLimit = 0;
  let energyCharge = 0;
  let highestSlab = slabs[0];
  const slabDetails = [];

  for (const slab of slabs) {
    if (remaining <= 0) break;
    const width = slab.limit === Infinity ? remaining : slab.limit - prevLimit;
    const unitsInSlab = Math.min(remaining, width);
    const cost = unitsInSlab * slab.rate;

    energyCharge += cost;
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

  const fixedCharge = highestSlab.fixedCharge;
  const fcSurcharge = units * TARIFF_FEES.fcSurchargePerUnit;
  const fcaAdjustment = units * TARIFF_FEES.fcaPerUnit;
  const qtaAdjustment = units * TARIFF_FEES.qtaPerUnit;
  const electricityDuty = energyCharge * TARIFF_FEES.electricityDutyRate;

  const gstBase =
    energyCharge + fixedCharge + fcSurcharge + fcaAdjustment + qtaAdjustment;
  const gst = gstBase * TARIFF_FEES.gstRate;

  const tvFee = TARIFF_FEES.tvFee;
  const preIncomeTaxTotal = gstBase + electricityDuty + gst + tvFee;

  const incomeTax =
    !isFiler && preIncomeTaxTotal > TARIFF_FEES.nonFilerWhtThreshold
      ? preIncomeTaxTotal * TARIFF_FEES.nonFilerWhtRate
      : 0;

  const totalBill = preIncomeTaxTotal + incomeTax;
  const averageRate = energyCharge / units;

  return {
    totalUnits: units,
    effectiveCategory: protectedApplied ? "Protected" : "Unprotected",
    protectedLost,
    energyCharge,
    fixedCharge,
    fcSurcharge,
    fcaAdjustment,
    qtaAdjustment,
    electricityDuty,
    gst,
    tvFee,
    incomeTax,
    totalBill,
    averageRate,
    highestSlab,
    slabDetails,
  };
}
