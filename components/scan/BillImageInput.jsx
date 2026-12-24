"use client";

import { useEffect, useRef, useState } from "react";

export default function BillImageInput({
  previewUrl,
  fileName,
  isAnalyzing,
  onSelectFile,
  onAnalyze,
  onClear,
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [facingMode, setFacingMode] = useState("environment");

  const uploadInputRef = useRef(null);
  const mobileCameraInputRef = useRef(null);
  const videoRef = useRef(null);
  const streamRef = useRef(null);

  function stopCamera() {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setCameraActive(false);
  }

  useEffect(() => {
    return () => stopCamera();
  }, []);

  async function startCamera(nextFacing = facingMode) {
    setCameraError("");

    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia
    ) {
      // Fallback to native device camera file input
      mobileCameraInputRef.current?.click();
      return;
    }

    stopCamera();

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: nextFacing },
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
        audio: false,
      });

      streamRef.current = stream;
      setFacingMode(nextFacing);
      setCameraActive(true);

      // Attach stream once video element renders
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      });
    } catch {
      setCameraError(
        "Camera access was denied or unavailable. You can upload an image or use your device camera picker below."
      );
      setCameraActive(false);
    }
  }

  function handleCapturePhoto() {
    const video = videoRef.current;
    if (!video || !video.videoWidth || !video.videoHeight) return;

    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const capturedFile = new File([blob], `bill-scan-${Date.now()}.jpg`, {
          type: "image/jpeg",
        });
        stopCamera();
        onSelectFile(capturedFile);
      },
      "image/jpeg",
      0.92
    );
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (file) {
      stopCamera();
      onSelectFile(file);
    }
    e.target.value = "";
  }

  function handleDrop(e) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      stopCamera();
      onSelectFile(file);
    }
  }

  return (
    <div className="rounded-3xl border border-yellow-200 bg-yellow-50/40 p-5 sm:p-6">
      {/* Hidden File Inputs */}
      <input
        ref={uploadInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        ref={mobileCameraInputRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* STATE 1: Live Camera Viewfinder */}
      {cameraActive && (
        <div className="overflow-hidden rounded-2xl border-2 border-yellow-400 bg-zinc-950">
          <div className="relative aspect-[4/3] w-full bg-zinc-950 sm:aspect-[16/10]">
            <video
              ref={videoRef}
              autoPlay
              playsInline
              muted
              className="h-full w-full object-cover"
            />
            {/* Bill Alignment Guide Frame */}
            <div className="pointer-events-none absolute inset-5 rounded-2xl border-2 border-dashed border-yellow-400/90 sm:inset-8">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-yellow-400 px-3 py-0.5 text-[11px] font-bold text-zinc-950 shadow">
                Align front side of bill
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 bg-zinc-950 p-4">
            <button
              type="button"
              onClick={stopCamera}
              className="rounded-full border border-zinc-700 px-4 py-2 text-xs font-bold text-zinc-200 transition-colors hover:bg-zinc-800"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleCapturePhoto}
              className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-2.5 text-sm font-extrabold text-zinc-950 shadow-sm transition-transform hover:scale-105 hover:bg-yellow-300"
            >
              <span className="h-3 w-3 rounded-full border-2 border-zinc-950 bg-white" />
              Capture Bill
            </button>
            <button
              type="button"
              onClick={() =>
                startCamera(facingMode === "environment" ? "user" : "environment")
              }
              className="rounded-full border border-zinc-700 px-4 py-2 text-xs font-bold text-zinc-200 transition-colors hover:bg-zinc-800"
            >
              Flip Camera
            </button>
          </div>
        </div>
      )}

      {/* STATE 2: Selected / Captured Image Preview */}
      {!cameraActive && previewUrl && (
        <div>
          <div className="relative overflow-hidden rounded-2xl border-2 border-yellow-300 bg-zinc-950/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt="Electricity bill preview"
              className={`max-h-[420px] w-full object-contain transition-opacity ${
                isAnalyzing ? "opacity-75" : "opacity-100"
              }`}
            />

            {/* Animated Laser Scan Overlay while Gemini analyzes */}
            {isAnalyzing && (
              <div className="pointer-events-none absolute inset-0 bg-zinc-950/20">
                <div className="animate-scan-line absolute left-3 right-3 h-1 rounded-full bg-yellow-400 shadow-[0_0_20px_5px_rgba(250,204,21,0.85)]" />
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-zinc-950/90 px-4 py-1.5 text-xs font-bold text-yellow-300 shadow-lg">
                  Gemini AI is reading your bill…
                </div>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="truncate text-sm font-bold text-zinc-950">
                {fileName}
              </p>
              <p className="text-xs text-zinc-500">
                Make sure the front side totals, units &amp; taxes are clearly
                visible.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={isAnalyzing}
                onClick={onClear}
                className="rounded-full border border-zinc-200 bg-white px-4 py-2 text-xs font-bold text-zinc-700 transition-colors hover:bg-zinc-50 disabled:opacity-50"
              >
                Remove
              </button>
              <button
                type="button"
                disabled={isAnalyzing}
                onClick={() => startCamera("environment")}
                className="rounded-full border border-yellow-300 bg-white px-4 py-2 text-xs font-bold text-zinc-900 transition-colors hover:bg-yellow-100 disabled:opacity-50"
              >
                Retake
              </button>
              <button
                type="button"
                disabled={isAnalyzing}
                onClick={onAnalyze}
                className="inline-flex items-center gap-2 rounded-full bg-yellow-400 px-6 py-2.5 text-sm font-extrabold text-zinc-950 shadow-sm shadow-yellow-300/70 transition-all hover:-translate-y-0.5 hover:bg-yellow-300 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {isAnalyzing ? (
                  <>
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-zinc-950 border-t-transparent" />
                    Analyzing…
                  </>
                ) : (
                  <>
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                    </svg>
                    Analyze with Gemini AI
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STATE 3: Upload / Camera Dropzone */}
      {!cameraActive && !previewUrl && (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-all duration-200 ${
            isDragging
              ? "border-yellow-500 bg-yellow-100/70"
              : "border-yellow-300 bg-white hover:border-yellow-400 hover:bg-yellow-50/40"
          }`}
        >
          <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl bg-yellow-400 text-zinc-950 shadow-sm">
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-pulse-ring rounded-2xl border-2 border-yellow-400"
            />
            <svg
              className="h-8 w-8"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 7V5a2 2 0 012-2h2M17 3h2a2 2 0 012 2v2M21 17v2a2 2 0 01-2 2h-2M7 21H5a2 2 0 01-2-2v-2" />
              <path d="M7 12h10" />
            </svg>
          </div>

          <h2 className="mt-5 text-lg font-extrabold text-zinc-950">
            Upload or capture the front side of your bill
          </h2>
          <p className="mt-1.5 max-w-md text-xs leading-relaxed text-zinc-500 sm:text-sm">
            Supports JPG, PNG, WebP, or HEIC up to 10 MB. Gemini AI will read
            your units, charges, and taxes to explain your bill.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => uploadInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-yellow-400 px-6 py-3 text-sm font-bold text-zinc-950 shadow-sm shadow-yellow-300/70 transition-all hover:-translate-y-0.5 hover:bg-yellow-300"
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                <path d="M17 8l-5-5-5 5M12 3v12" />
              </svg>
              Upload Bill Image
            </button>

            <button
              type="button"
              onClick={() => startCamera("environment")}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-zinc-950 px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-zinc-800"
            >
              <svg
                className="h-4 w-4 text-yellow-400"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
                <circle cx="12" cy="13" r="4" />
              </svg>
              Take a Photo
            </button>
          </div>

          {cameraError && (
            <div className="mt-4 max-w-md rounded-xl border border-yellow-300 bg-yellow-50 px-4 py-2.5 text-xs font-medium text-zinc-800">
              {cameraError}{" "}
              <button
                type="button"
                onClick={() => mobileCameraInputRef.current?.click()}
                className="font-bold text-zinc-950 underline"
              >
                Open device camera
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
