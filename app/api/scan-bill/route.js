import { NextResponse } from "next/server";

const ALLOWED_MIME_TYPES = new Set([
  "image/jpeg",
  "image/jpg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);

const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

const GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta";

const BILL_ANALYSIS_PROMPT = `You are BattiAlert AI, an expert electricity bill analyst specializing in Pakistani (especially K-Electric, LESCO, IESCO, MEPCO, GEPCO, FESCO, PESCO, HESCO, SEPCO, QESCO) and general residential electricity bills.

Carefully examine the uploaded image of the FRONT SIDE of the bill.
Extract visible details accurately—never invent numbers that are not visible on the bill (use "Not visible" if unreadable or missing).

IMPORTANT LANGUAGE RULE:
Write ALL human-readable remarks, explanations, notes, reasons, and tips in simple, friendly, natural **Roman Urdu** (Urdu written in English/Latin alphabet — e.g. "Aapka bill is mahine zyada aaya hai kyunki units 300 se upar chale gaye hain aur fuel adjustment charge bhi shamil hai."). Keep technical abbreviations like kWh, PKR, GST, FCA, QTA, AC, LED as-is so it is easy to understand.
Keep field labels ("label"), enum values ("billLevel", "impact"), and extracted numeric values clean and readable.

Return ONLY a valid JSON object matching this exact schema (no markdown code fences, no extra text):
{
  "isElectricityBill": true,
  "provider": "Utility company name (e.g. K-Electric) or Unknown",
  "billingMonth": "Billing month/year shown on bill or Not visible",
  "totalAmountPKR": "Current bill payable amount with currency (e.g. PKR 18,450) or Not visible",
  "unitsConsumed": "Units consumed with unit (e.g. 420 kWh) or Not visible",
  "dueDate": "Due date or Not visible",
  "consumerCategory": "Tariff/category if visible (e.g. Residential A-1) or Not visible",
  "billLevel": "high | normal | low | unknown",
  "levelSummary": "Clear 1-2 sentence explanation in Roman Urdu of whether this bill is high, normal, or low and the biggest reason visible on the bill.",
  "keyFindings": [
    {
      "label": "Short label (e.g. GST / Taxes, Fuel Adjustment, Arrears, Slab, Previous Month Comparison, Peak Units)",
      "value": "Exact visible value",
      "note": "Brief context in Roman Urdu on how this affected the bill"
    }
  ],
  "whyHighOrLow": [
    "Specific reason #1 in Roman Urdu grounded in the bill image",
    "Specific reason #2 in Roman Urdu grounded in the bill image"
  ],
  "reductionTips": [
    {
      "title": "Actionable short title in Roman Urdu",
      "impact": "High | Medium | Quick Win",
      "description": "Practical advice in Roman Urdu tailored to what you saw on the bill"
    }
  ],
  "imageQualityNote": "Empty string if clear, otherwise briefly mention in Roman Urdu any blurry or cut-off area."
}

If the uploaded image is NOT an electricity bill, set "isElectricityBill": false, "billLevel": "unknown", explain politely in Roman Urdu inside "levelSummary" what seems to be in the image, and keep arrays empty.`;

async function callGeminiGenerate({ apiKey, model, mimeType, base64Data }) {
  return fetch(`${GEMINI_BASE_URL}/models/${model}:generateContent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            { text: BILL_ANALYSIS_PROMPT },
            {
              inline_data: {
                mime_type: mimeType,
                data: base64Data,
              },
            },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.2,
        responseMimeType: "application/json",
      },
    }),
  });
}

async function discoverFlashModel(apiKey) {
  try {
    const res = await fetch(`${GEMINI_BASE_URL}/models`, {
      headers: { "x-goog-api-key": apiKey },
    });
    if (!res.ok) return null;

    const data = await res.json();
    const models = Array.isArray(data?.models) ? data.models : [];

    const candidates = models
      .filter(
        (m) =>
          Array.isArray(m.supportedGenerationMethods) &&
          m.supportedGenerationMethods.includes("generateContent") &&
          typeof m.name === "string"
      )
      .map((m) => m.name.replace(/^models\//, ""));

    const flashCandidate = candidates.find(
      (name) => name.includes("flash") && !name.includes("audio") && !name.includes("tts")
    );
    return flashCandidate || candidates.find((name) => name.includes("gemini")) || null;
  } catch {
    return null;
  }
}

function parseJsonSafely(text) {
  if (!text || typeof text !== "string") return null;
  try {
    return JSON.parse(text);
  } catch {
    const cleaned = text
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/, "")
      .trim();
    try {
      return JSON.parse(cleaned);
    } catch {
      return null;
    }
  }
}

export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "GEMINI_API_KEY is missing in your .env file. Please add it and restart the server.",
        },
        { status: 500 }
      );
    }

    const formData = await request.formData();
    const file = formData.get("bill");

    if (!file || typeof file === "string") {
      return NextResponse.json(
        { error: "Please upload or capture an image of your electricity bill." },
        { status: 400 }
      );
    }

    const rawMime = (file.type || "image/jpeg").toLowerCase();
    const mimeType = rawMime === "image/jpg" ? "image/jpeg" : rawMime;

    if (!ALLOWED_MIME_TYPES.has(rawMime)) {
      return NextResponse.json(
        {
          error:
            "Unsupported file format. Please upload a JPG, PNG, WebP, or HEIC image.",
        },
        { status: 400 }
      );
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        {
          error:
            "Image is too large (max 10 MB). Please upload a smaller photo.",
        },
        { status: 400 }
      );
    }

    const arrayBuffer = await file.arrayBuffer();
    const base64Data = Buffer.from(arrayBuffer).toString("base64");

    let modelUsed = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
    let geminiRes = await callGeminiGenerate({
      apiKey,
      model: modelUsed,
      mimeType,
      base64Data,
    });

    // If the default model name is unavailable/retired for this key, discover an active Flash model once
    if (geminiRes.status === 404) {
      const discovered = await discoverFlashModel(apiKey);
      if (discovered && discovered !== modelUsed) {
        modelUsed = discovered;
        geminiRes = await callGeminiGenerate({
          apiKey,
          model: modelUsed,
          mimeType,
          base64Data,
        });
      }
    }

    const geminiData = await geminiRes.json().catch(() => null);

    if (!geminiRes.ok) {
      const upstreamMessage =
        geminiData?.error?.message ||
        "Gemini AI could not process the bill image.";

      if (geminiRes.status === 401 || geminiRes.status === 403) {
        return NextResponse.json(
          {
            error: `Gemini API authentication failed: ${upstreamMessage}. Please verify GEMINI_API_KEY in your .env file.`,
          },
          { status: geminiRes.status }
        );
      }

      if (geminiRes.status === 429) {
        return NextResponse.json(
          {
            error:
              "Gemini API rate limit or quota reached. Please wait a moment and try again.",
          },
          { status: 429 }
        );
      }

      return NextResponse.json(
        { error: upstreamMessage },
        { status: geminiRes.status || 502 }
      );
    }

    const candidate = geminiData?.candidates?.[0];
    if (candidate?.finishReason === "SAFETY") {
      return NextResponse.json(
        {
          error:
            "Gemini AI safety filter ne yeh image block kar di. Please bill ki clear, saaf photo upload karein.",
        },
        { status: 422 }
      );
    }

    const textOutput =
      candidate?.content?.parts
        ?.map((part) => part.text || "")
        .join("")
        .trim() || "";

    const analysis = parseJsonSafely(textOutput);

    if (!analysis) {
      return NextResponse.json(
        {
          error:
            "Gemini responded, but the analysis format could not be parsed. Please try again with a clearer photo of the front side of your bill.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      model: modelUsed,
      analysis: {
        isElectricityBill: Boolean(analysis.isElectricityBill),
        provider: analysis.provider || "Unknown",
        billingMonth: analysis.billingMonth || "Not visible",
        totalAmountPKR: analysis.totalAmountPKR || "Not visible",
        unitsConsumed: analysis.unitsConsumed || "Not visible",
        dueDate: analysis.dueDate || "Not visible",
        consumerCategory: analysis.consumerCategory || "Not visible",
        billLevel: ["high", "normal", "low", "unknown"].includes(
          analysis.billLevel
        )
          ? analysis.billLevel
          : "unknown",
        levelSummary: analysis.levelSummary || "",
        keyFindings: Array.isArray(analysis.keyFindings)
          ? analysis.keyFindings
          : [],
        whyHighOrLow: Array.isArray(analysis.whyHighOrLow)
          ? analysis.whyHighOrLow
          : [],
        reductionTips: Array.isArray(analysis.reductionTips)
          ? analysis.reductionTips
          : [],
        imageQualityNote: analysis.imageQualityNote || "",
      },
    });
  } catch (err) {
    console.error("Scan bill API error:", err);
    return NextResponse.json(
      { error: "Something went wrong while scanning your bill." },
      { status: 500 }
    );
  }
}
