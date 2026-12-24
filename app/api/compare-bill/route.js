import { NextResponse } from "next/server";

const GEMINI_BASE_URL = "https://generativelanguage.googleapis.com/v1beta";

async function callGeminiText({ apiKey, model, prompt }) {
  return fetch(`${GEMINI_BASE_URL}/models/${model}:generateContent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.25,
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
      (name) =>
        name.includes("flash") &&
        !name.includes("audio") &&
        !name.includes("tts")
    );
    return (
      flashCandidate ||
      candidates.find((name) => name.includes("gemini")) ||
      null
    );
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

function extractNumber(raw) {
  if (typeof raw === "number" && Number.isFinite(raw)) return raw;
  if (typeof raw !== "string") return null;
  const cleaned = raw.replace(/,/g, "");
  const match = cleaned.match(/\d+(\.\d+)?/);
  return match ? Number(match[0]) : null;
}

export async function POST(request) {
  try {
    const apiKey = process.env.GEMINI_API_KEY?.trim();

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            "GEMINI_API_KEY .env file mein mojood nahi hai. Please add karein aur server restart karein.",
        },
        { status: 500 }
      );
    }

    const body = await request.json().catch(() => null);
    const { scannedBill, estimatedBill, appliances } = body || {};

    if (!scannedBill || !estimatedBill) {
      return NextResponse.json(
        { error: "Scanned bill aur estimated bill dono required hain." },
        { status: 400 }
      );
    }

    const actualAmount = extractNumber(scannedBill.totalAmountPKR);
    const estimatedAmount = Number(estimatedBill.totalBill) || 0;
    const actualUnits = extractNumber(scannedBill.unitsConsumed);
    const estimatedUnits = Number(estimatedBill.totalUnits) || 0;

    const amountDiff =
      actualAmount !== null ? Math.round(actualAmount - estimatedAmount) : null;
    const unitsDiff =
      actualUnits !== null
        ? Number((actualUnits - estimatedUnits).toFixed(1))
        : null;

    const appliancesSummary = Array.isArray(appliances) && appliances.length > 0
      ? appliances
          .map(
            (item) =>
              `- ${item.name} (${item.watts}W × ${item.quantity}, ${item.hoursPerDay} hrs/day, ${item.daysPerMonth} days/mo)`
          )
          .join("\n")
      : "No appliance list saved.";

    const prompt = `You are BattiAlert AI, an expert Pakistani electricity bill advisor.

Compare the user's ACTUAL scanned electricity bill against their ESTIMATED bill calculated on BattiAlert's Bill Estimator page.

ACTUAL SCANNED BILL:
- Provider: ${scannedBill.provider || "Unknown"}
- Billing Month: ${scannedBill.billingMonth || "Not visible"}
- Actual Total Bill: ${scannedBill.totalAmountPKR || "Not visible"}
- Actual Units: ${scannedBill.unitsConsumed || "Not visible"}
- Category: ${scannedBill.consumerCategory || "Not visible"}
- Key Findings: ${JSON.stringify(scannedBill.keyFindings || [])}

ESTIMATED BILL (FROM BILL PAGE):
- Estimated Total Bill: PKR ${Math.round(estimatedAmount)}
- Estimated Units: ${estimatedUnits.toFixed(1)} kWh
- Category: ${estimatedBill.effectiveCategory || "Unprotected"}
- Energy Charge: PKR ${Math.round(estimatedBill.energyCharge || 0)}
- Fixed Charge: PKR ${Math.round(estimatedBill.fixedCharge || 0)}
- GST: PKR ${Math.round(estimatedBill.gst || 0)}
- FC Surcharge: PKR ${Math.round(estimatedBill.fcSurcharge || 0)}
- FCA + QTA: PKR ${Math.round((estimatedBill.fcaAdjustment || 0) + (estimatedBill.qtaAdjustment || 0))}

USER'S SAVED APPLIANCES:
${appliancesSummary}

DIFFERENCES:
- Bill Difference (Actual - Estimated): ${amountDiff !== null ? `PKR ${amountDiff}` : "Unknown"}
- Units Difference (Actual - Estimated): ${unitsDiff !== null ? `${unitsDiff} kWh` : "Unknown"}

IMPORTANT LANGUAGE RULE:
Write ALL text fields ("headline", "summary", "reasons", "actionTips") in natural, friendly, easy-to-read **Roman Urdu** (Urdu in English/Latin letters). Keep technical terms like PKR, kWh, AC, GST, FCA, QTA, UPS as-is.

Return ONLY a valid JSON object matching this exact schema (no markdown fences):
{
  "verdict": "higher | lower | match | unknown",
  "headline": "Short crisp Roman Urdu headline summarizing the comparison",
  "summary": "Clear 2-3 sentence Roman Urdu explanation of how the actual bill compares to the estimate and what likely drove the difference.",
  "reasons": [
    "Specific Roman Urdu reason #1 explaining why actual is higher/lower than estimated (e.g. forgotten appliances, AC usage, arrears, higher FCA/taxes, slab jump)",
    "Specific Roman Urdu reason #2"
  ],
  "actionTips": [
    "Specific practical Roman Urdu step #1 referencing the user's appliances or bill charges",
    "Specific practical Roman Urdu step #2"
  ]
}`;

    let modelUsed = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
    let geminiRes = await callGeminiText({
      apiKey,
      model: modelUsed,
      prompt,
    });

    if (geminiRes.status === 404) {
      const discovered = await discoverFlashModel(apiKey);
      if (discovered && discovered !== modelUsed) {
        modelUsed = discovered;
        geminiRes = await callGeminiText({
          apiKey,
          model: modelUsed,
          prompt,
        });
      }
    }

    const geminiData = await geminiRes.json().catch(() => null);

    if (!geminiRes.ok) {
      return NextResponse.json(
        {
          error:
            geminiData?.error?.message ||
            "Gemini AI comparison complete nahi kar saka.",
        },
        { status: geminiRes.status || 502 }
      );
    }

    const candidate = geminiData?.candidates?.[0];
    if (candidate?.finishReason === "SAFETY") {
      return NextResponse.json(
        {
          error:
            "Gemini AI safety filter ne response block kar diya. Dobara try karein.",
        },
        { status: 422 }
      );
    }

    const textOutput =
      candidate?.content?.parts
        ?.map((part) => part.text || "")
        .join("")
        .trim() || "";

    const comparison = parseJsonSafely(textOutput);

    if (!comparison) {
      return NextResponse.json(
        { error: "AI comparison format parse nahi ho saka. Dobara try karein." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      model: modelUsed,
      numbers: {
        actualAmount,
        estimatedAmount: Math.round(estimatedAmount),
        amountDiff,
        actualUnits,
        estimatedUnits: Number(estimatedUnits.toFixed(1)),
        unitsDiff,
      },
      comparison: {
        verdict: ["higher", "lower", "match", "unknown"].includes(
          comparison.verdict
        )
          ? comparison.verdict
          : "unknown",
        headline: comparison.headline || "",
        summary: comparison.summary || "",
        reasons: Array.isArray(comparison.reasons) ? comparison.reasons : [],
        actionTips: Array.isArray(comparison.actionTips)
          ? comparison.actionTips
          : [],
      },
    });
  } catch (err) {
    console.error("Compare bill API error:", err);
    return NextResponse.json(
      { error: "Comparison ke dauran koi masla aa gaya." },
      { status: 500 }
    );
  }
}
