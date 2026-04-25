// Real image color analysis for TriSense Heal Patch
// Detects: Dark Pink (acidic/infection), Dark Yellow (bacterial),
// Cyan/Hydrogel spread (moisture/temperature)

export function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  let h = 0;
  let s = 0;
  const l = (max + min) / 2;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)); break;
      case g: h = ((b - r) / d + 2); break;
      case b: h = ((r - g) / d + 4); break;
      default: break;
    }
    h /= 6;
  }
  return { h: h * 360, s: s * 100, l: l * 100 };
}

export function analyzeImage(imageElement) {
  const canvas = document.createElement("canvas");
  const w = 200;
  const h = 200;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  ctx.drawImage(imageElement, 0, 0, w, h);
  const data = ctx.getImageData(0, 0, w, h).data;

  let pinkCount = 0;
  let yellowCount = 0;
  let cyanCount = 0;
  let totalCount = 0;
  let avgR = 0, avgG = 0, avgB = 0;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i];
    const g = data[i + 1];
    const b = data[i + 2];
    const a = data[i + 3];
    if (a < 100) continue;

    const { h: hue, s, l } = rgbToHsl(r, g, b);
    if (s < 12 || l < 8 || l > 96) continue;

    totalCount++;
    avgR += r; avgG += g; avgB += b;

    // Dark pink / magenta: hue ~ 310-355, decent saturation
    if ((hue >= 300 && hue <= 360) || hue < 10) {
      if (s > 25 && l < 70 && r > b && r > g) pinkCount++;
    }
    // Dark yellow / amber / mustard: hue ~ 35-65
    if (hue >= 30 && hue <= 70 && s > 30 && l > 25 && l < 75) {
      yellowCount++;
    }
    // Cyan / hydrogel spread: hue ~ 160-210
    if (hue >= 155 && hue <= 215 && s > 20) {
      cyanCount++;
    }
  }

  if (totalCount === 0) {
    return {
      status: "normal",
      label: "No Sample Detected",
      detail: "Could not detect a patch sample. Please try another image.",
      scores: { pink: 0, yellow: 0, cyan: 0 },
      avgColor: "#888888",
      recommendation: "Re-capture the patch under good lighting.",
    };
  }

  avgR = Math.round(avgR / totalCount);
  avgG = Math.round(avgG / totalCount);
  avgB = Math.round(avgB / totalCount);
  const avgColor = `rgb(${avgR}, ${avgG}, ${avgB})`;

  const pinkPct = (pinkCount / totalCount) * 100;
  const yellowPct = (yellowCount / totalCount) * 100;
  const cyanPct = (cyanCount / totalCount) * 100;

  return classifyResult({ pink: pinkPct, yellow: yellowPct, cyan: cyanPct }, avgColor);
}

export function classifyResult(scores, avgColor = "#888888") {
  const { pink, yellow, cyan } = scores;
  const max = Math.max(pink, yellow, cyan);

  if (max < 6) {
    return {
      status: "normal",
      label: "Normal — Healing Progressing",
      detail:
        "No significant color shift detected. The wound environment appears stable with no signs of infection or excessive moisture.",
      scores,
      avgColor,
      sensor: "none",
      recommendation:
        "Keep the patch clean and dry. Re-scan in 4–6 hours to track healing progress.",
    };
  }

  if (max === pink && pink >= 18) {
    return {
      status: "critical",
      label: "Critical — Infection Risk (Acidic pH)",
      detail:
        "Anthocyanin sensor shows dark pink coloration. Wound pH is acidic, indicating likely bacterial infection or tissue acidosis.",
      scores,
      avgColor,
      sensor: "anthocyanin",
      recommendation:
        "Seek medical attention immediately. Replace the patch with a sterile dressing and avoid self-medication.",
    };
  }

  if (max === yellow && yellow >= 15) {
    return {
      status: "alert",
      label: "Alert — Bacterial Activity",
      detail:
        "Curcumin sensor shows dark yellow coloration, suggesting elevated bacterial enzymes near the wound site.",
      scores,
      avgColor,
      sensor: "curcumin",
      recommendation:
        "Clean the wound with sterile saline, apply prescribed antibacterial dressing, and consult a clinician within 24 hours.",
    };
  }

  if (max === cyan && cyan >= 15) {
    return {
      status: "alert",
      label: "Alert — Moisture / Temperature Imbalance",
      detail:
        "Hydrogel zone has spread, indicating excess moisture or rising wound temperature — early sign of inflammation.",
      scores,
      avgColor,
      sensor: "hydrogel",
      recommendation:
        "Replace the patch with a fresh one, keep the area ventilated, and monitor for swelling or warmth.",
    };
  }

  return {
    status: "alert",
    label: "Alert — Mild Color Shift Detected",
    detail:
      "Subtle changes detected across sensor zones. Continue monitoring closely.",
    scores,
    avgColor,
    sensor: "mixed",
    recommendation:
      "Re-scan in 1–2 hours. If color intensifies, consult a healthcare professional.",
  };
}

export function simulateRandomResult() {
  const presets = [
    { pink: 2, yellow: 3, cyan: 4 },
    { pink: 25, yellow: 5, cyan: 6 },
    { pink: 4, yellow: 22, cyan: 7 },
    { pink: 5, yellow: 6, cyan: 24 },
    { pink: 18, yellow: 12, cyan: 8 },
  ];
  const pick = presets[Math.floor(Math.random() * presets.length)];
  return classifyResult(pick, "#a8b3c7");
}
