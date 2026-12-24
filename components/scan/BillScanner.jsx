"use client";

import { useEffect, useState } from "react";
import BillImageInput from "./BillImageInput";
import BillAnalysisResult from "./BillAnalysisResult";

export default function BillScanner() {
  const [imageFile, setImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysis, setAnalysis] = useState(null);
  const [modelUsed, setModelUsed] = useState("");
  const [error, setError] = useState("");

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
    setError("");
  }

  function handleClear() {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setImageFile(null);
    setPreviewUrl("");
    setAnalysis(null);
    setModelUsed("");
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
          data?.error ||
            "Could not analyze the bill image. Please try again."
        );
        return;
      }

      setAnalysis(data.analysis);
      setModelUsed(data.model || "");
    } catch {
      setError(
        "Network error while contacting Gemini AI. Please check your connection and try again."
      );
    } finally {
      setIsAnalyzing(false);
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
          Powered by Gemini AI
        </span>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-950 sm:text-4xl">
          Scan your electricity bill
        </h1>
        <p className="mt-2.5 text-sm leading-relaxed text-zinc-600 sm:text-base">
          Upload an image or take a photo of the front side of your electricity
          bill. Gemini AI will read your charges, explain why your bill is high
          or low, and suggest practical ways to reduce it.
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

      {/* Helpful Scanning Tips (shown before analysis) */}
      {!analysis && !isAnalyzing && (
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            {
              title: "Front side only",
              text: "Capture the full front page showing units, payable amount, and tax breakdown.",
            },
            {
              title: "Good lighting",
              text: "Avoid strong shadows or glare so Gemini AI reads every number accurately.",
            },
            {
              title: "Private & secure",
              text: "Your API key stays strictly on the server via .env and is never exposed to the browser.",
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
