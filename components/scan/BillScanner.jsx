"use client";

import { useEffect, useState } from "react";
import BillImageInput from "./BillImageInput";
import BillAnalysisResult from "./BillAnalysisResult";
import BillComparisonCard from "./BillComparisonCard";

const BILL_ESTIMATE_STORAGE_KEY = "batti-alert-bill-estimate";
const APPLIANCES_STORAGE_KEY = "batti-alert-bill-appliances";

export default function BillScanner() {
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [modelUsed, setModelUsed] = useState("");
  const [error, setError] = useState("");

  // Saved Bill Estimator data from /bill
  const [estimatedBill, setEstimatedBill] = useState(null);
  const [savedAppliances, setSavedAppliances] = useState([]);
  const [isComparing, setIsComparing] = useState(false);
  const [comparisonData, setComparisonData] = useState(null);
  const [compareError, setCompareError] = useState("");

  function loadSavedEstimate() {
    try {
      const est = window.localStorage.getItem(BILL_ESTIMATE_STORAGE_KEY);
      if (est) {
        const parsedEst = JSON.parse(est);
        setEstimatedBill(parsedEst);
      } else {
        setEstimatedBill(null);
      }

      const items = window.localStorage.getItem(APPLIANCES_STORAGE_KEY);
      if (items) {
        const parsedItems = JSON.parse(items);
        setSavedAppliances(Array.isArray(parsedItems) ? parsedItems : []);
      } else {
        setSavedAppliances([]);
      }
    } catch {
      setEstimatedBill(null);
      setSavedAppliances([]);
    }
  }

  // Keep saved Bill Estimator data synced when user returns to this tab or updates /bill
  useEffect(() => {
    const timer = window.setTimeout(loadSavedEstimate, 0);
    function handleSync() {
      loadSavedEstimate();
    }
    window.addEventListener("focus", handleSync);
    window.addEventListener("storage", handleSync);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", handleSync);
      window.removeEventListener("storage", handleSync);
    };
  }, []);

  // Clean up object URLs to avoid memory leaks
  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  function handleSelectFile(file) {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setImageFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setAnalysis(null);
    setComparisonData(null);
    setCompareError("");
    setError("");
  }

  function handleClear() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setImageFile(null);
    setPreviewUrl("");
    setAnalysis(null);
    setModelUsed("");
    setComparisonData(null);
    setCompareError("");
    setError("");
  }

  async function handleAnalyze() {
    if (!imageFile) {
      setError("Please upload or capture your electricity bill first.");
      return;
    }

    setIsAnalyzing(true);
    setError("");
    setAnalysis(null);
    setComparisonData(null);
    setCompareError("");

    try {
      const formData = new FormData();
      formData.append("bill", imageFile);

      const response = await fetch("/api/scan-bill", {
        method: "POST",
        body: formData,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        setError(
          data?.error || "Could not analyze the bill image. Please try again."
        );
        return;
      }

      setAnalysis(data.analysis);
      setModelUsed(data.model || "");
      loadSavedEstimate();
    } catch {
      setError(
        "Network error while contacting Gemini AI. Please check your connection and try again."
      );
    } finally {
      setIsAnalyzing(false);
    }
  }

  async function handleCompare() {
    loadSavedEstimate();

    if (!analysis || !analysis.isElectricityBill) {
      setCompareError("Pehle apna electricity bill scan karein.");
      return;
    }

    let latestEstimate = estimatedBill;
    let latestAppliances = savedAppliances;

    try {
      const est = window.localStorage.getItem(BILL_ESTIMATE_STORAGE_KEY);
      if (est) latestEstimate = JSON.parse(est);
      const items = window.localStorage.getItem(APPLIANCES_STORAGE_KEY);
      if (items) {
        const parsed = JSON.parse(items);
        if (Array.isArray(parsed)) latestAppliances = parsed;
      }
    } catch {
      // Fallback to state values
    }

    if (!latestEstimate || Number(latestEstimate.totalBill) <= 0) {
      setCompareError(
        "Bill Estimator page par koi saved estimate nahi mila. Pehle wahan appliances add karein."
      );
      return;
    }

    setIsComparing(true);
    setCompareError("");

    try {
      const response = await fetch("/api/compare-bill", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          scannedBill: analysis,
          estimatedBill: latestEstimate,
          appliances: latestAppliances,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        setCompareError(
          data?.error || "Comparison nahi ho saka. Dobara try karein."
        );
        return;
      }

      setComparisonData(data);
    } catch {
      setCompareError(
        "Network error: Gemini AI se comparison nahi ho saka. Dobara koshish karein."
      );
    } finally {
      setIsComparing(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Page Header */}
      <div className="max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-yellow-300 bg-yellow-100 px-3.5 py-1 text-xs font-bold tracking-wide text-zinc-900 uppercase">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-yellow-500 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-yellow-500" />
          </span>
          Powered by Gemini AI · Roman Urdu
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
          Scan your electricity bill
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
          Apne bijli ke bill ki front side upload karein ya camera se tasveer
          lein. Gemini AI Roman Urdu mein samjhayega ke bill zyada ya kam kyun
          aaya hai aur aap isay kaise kam kar sakte hain.
        </p>
      </div>

      {/* Upload / Camera Zone */}
      <div className="mt-8">
        <BillImageInput
          previewUrl={previewUrl}
          fileName={imageFile?.name || "Captured bill"}
          isAnalyzing={isAnalyzing}
          onSelectFile={handleSelectFile}
          onAnalyze={handleAnalyze}
          onClear={handleClear}
        />
      </div>

      {/* Error Message */}
      {error && (
        <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {error}
        </div>
      )}

      {/* AI Analysis Output */}
      <BillAnalysisResult
        result={analysis}
        modelUsed={modelUsed}
        onReset={handleClear}
      />

      {/* Compare Scanned Bill with Estimated Bill from /bill */}
      {analysis?.isElectricityBill && (
        <BillComparisonCard
          estimatedBill={estimatedBill}
          appliancesCount={savedAppliances.length}
          isComparing={isComparing}
          comparisonData={comparisonData}
          compareError={compareError}
          onCompare={handleCompare}
        />
      )}

      {/* Helpful Scanning Tips (shown before analysis) */}
      {!analysis && !isAnalyzing && (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              title: "Front side only",
              text: "Bill ki front side ki saaf photo lein jismein units, total amount aur taxes nazar aa rahe hon.",
            },
            {
              title: "Good lighting",
              text: "Achi roshni mein photo lein aur glare ya shadow se bachein taake Gemini AI sahi readings parh sake.",
            },
            {
              title: "Private & secure",
              text: "Aapki GEMINI_API_KEY sirf server par .env file se use hoti hai — browser mein kabhi expose nahi hoti.",
            },
          ].map((tip) => (
            <div
              key={tip.title}
              className="rounded-2xl border border-yellow-100 bg-yellow-50/40 p-4"
            >
              <h3 className="text-xs font-bold tracking-wide text-zinc-900 uppercase">
                {tip.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                {tip.text}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
