"use client";

import { useEffect, useMemo, useState } from "react";
import {
  calculateBillBreakdown,
  calculateUnits,
} from "@/dataset/bill/appliances";
import AppliancePicker from "./AppliancePicker";
import ApplianceList from "./ApplianceList";
import BillSummary from "./BillSummary";

const APPLIANCES_STORAGE_KEY = "batti-alert-bill-appliances";
const BILL_ESTIMATE_STORAGE_KEY = "batti-alert-bill-estimate";

export default function BillCalculator() {
  const [items, setItems] = useState([]);
  const [isProtected, setIsProtected] = useState(false);
  const [isFiler, setIsFiler] = useState(true);
  const [hydrated, setHydrated] = useState(false);

  // Restore saved appliances & bill preferences from localStorage
  useEffect(() => {
    try {
      const savedItems = window.localStorage.getItem(APPLIANCES_STORAGE_KEY);
      if (savedItems) {
        const parsedItems = JSON.parse(savedItems);
        if (Array.isArray(parsedItems)) {
          setItems(parsedItems);
        }
      }

      const savedBill = window.localStorage.getItem(BILL_ESTIMATE_STORAGE_KEY);
      if (savedBill) {
        const parsedBill = JSON.parse(savedBill);
        if (typeof parsedBill?.isProtected === "boolean") {
          setIsProtected(parsedBill.isProtected);
        }
        if (typeof parsedBill?.isFiler === "boolean") {
          setIsFiler(parsedBill.isFiler);
        }
      }
    } catch {
      // Ignore storage errors
    } finally {
      setHydrated(true);
    }
  }, []);

  const totalUnits = useMemo(
    () => items.reduce((sum, item) => sum + calculateUnits(item), 0),
    [items]
  );

  const breakdown = useMemo(
    () => calculateBillBreakdown(totalUnits, { isProtected, isFiler }),
    [totalUnits, isProtected, isFiler]
  );

  // Persist both appliance selection and calculated bill estimate to localStorage
  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(APPLIANCES_STORAGE_KEY, JSON.stringify(items));
      window.localStorage.setItem(
        BILL_ESTIMATE_STORAGE_KEY,
        JSON.stringify({
          ...breakdown,
          isProtected,
          isFiler,
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [items, breakdown, isProtected, isFiler, hydrated]);

  function handleAddAppliance(newItem) {
    setItems((prev) => [newItem, ...prev]);
  }

  function handleUpdateItem(uid, field, value) {
    if (!Number.isFinite(value) || value < 0) return;
    setItems((prev) =>
      prev.map((item) => (item.uid === uid ? { ...item, [field]: value } : item))
    );
  }

  function handleRemoveItem(uid) {
    setItems((prev) => prev.filter((item) => item.uid !== uid));
  }

  function handleClearAll() {
    setItems([]);
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page Header */}
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-100 px-3.5 py-1 text-xs font-bold tracking-wide text-zinc-900 uppercase">
          <span className="h-2 w-2 rounded-full bg-yellow-500" />
          Monthly Bill Estimator
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
          Estimate your electricity bill
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
          Select your appliances or add custom ones to calculate your estimated
          monthly bill using K-Electric / NEPRA Tariff A-1 residential slabs,
          surcharges, and taxes.
        </p>
      </div>

      {/* Main 2-Column Layout */}
      <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 xl:col-span-8">
          <AppliancePicker onAddAppliance={handleAddAppliance} />
          <ApplianceList
            items={items}
            totalUnits={totalUnits}
            onUpdateItem={handleUpdateItem}
            onRemoveItem={handleRemoveItem}
            onClearAll={handleClearAll}
          />
        </div>

        <div className="lg:col-span-5 xl:col-span-4">
          <BillSummary
            items={items}
            breakdown={breakdown}
            isProtected={isProtected}
            onToggleProtected={() => setIsProtected((prev) => !prev)}
            isFiler={isFiler}
            onToggleFiler={() => setIsFiler((prev) => !prev)}
          />
        </div>
      </div>
    </div>
  );
}
