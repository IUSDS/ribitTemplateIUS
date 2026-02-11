import { Anchor, Gauge, Wrench } from "lucide-react";

/**
 * Internal IDs used for ALL logic (do not translate these).
 * UI labels come from utils/data/homeV2Data/data.js
 */
export const SERIES_IDS = ["classic", "sport", "hybrid", "patrol"];

export const NAV_LINKS = [
  { id: "home", href: "#home" },
  { id: "boats", href: "#boats" },
  { id: "catalog", href: "#catalog" },
  { id: "configure", href: "#configure" },
  { id: "contact", href: "#contact" },
];

/**
 * Series definitions used for catalog + cards (logic backbone).
 * Titles/descriptions shown to users must come from Home V2 data (localized).
 */
const normalizePublicPath = (p) => {
  if (!p) return p;
  if (p.startsWith("./")) return p.replace("./", "/");
  return p;
};

export const BOAT_SERIES = [
  { id: "classic", legacyTitle: "Classic", imageUrl: normalizePublicPath("./images/boats/CL520.webp") },
  { id: "sport", legacyTitle: "Sport", imageUrl: normalizePublicPath("./images/boats/SP420.webp") },
  { id: "hybrid", legacyTitle: "Hybrid", imageUrl: normalizePublicPath("./images/boats/H520.webp") },
  {
    id: "patrol",
    legacyTitle: "Patrol",
  },
];

export const SERIES_TITLE_TO_ID = BOAT_SERIES.reduce((acc, s) => {
  acc[s.legacyTitle] = s.id;
  acc[s.id] = s.id; // allow passing ids too
  return acc;
}, {});

/**
 * Icons for WhyRibit features (text is localized from data).
 */
export const FEATURE_ICON_BY_ID = {
  builtTough: Anchor,
  performanceDriven: Gauge,
  customReady: Wrench,
};

/**
 * Model helper utilities
 */
export const getLengthValue = (lenStr) => {
  const n = parseFloat(String(lenStr || "").replace("m", ""));
  return Number.isFinite(n) ? n : 0;
};

const createModel = (code, seriesId, imageUrl, extra = {}) => {
  const numPart = code.replace(/\D/g, "");
  const raw = parseInt(numPart || "0", 10);
  const lengthM = (raw / 100).toFixed(1) + "m";

  return {
    id: code.toLowerCase(),
    name: code,
    length: lengthM,
    seriesId,
    imageUrl,
    ...extra,
  };
};

const IMG_CLASSIC = BOAT_SERIES.find((s) => s.id === "classic")?.imageUrl;
const IMG_SPORT = BOAT_SERIES.find((s) => s.id === "sport")?.imageUrl;
const IMG_HYBRID = BOAT_SERIES.find((s) => s.id === "hybrid")?.imageUrl;
const IMG_PATROL = BOAT_SERIES.find((s) => s.id === "patrol")?.imageUrl;

// Specific image for SP560 (Google Drive direct embed)
const IMG_SP560 = "https://drive.google.com/uc?export=view&id=1gRg3WlGV4I1dEhn--DRyX5vNBJ9ZWzZP";

// Client-provided images (WEBP) placed in /public with exact filenames
const CLIENT_IMAGE_MODELS = new Set([
  "CL330",
  "CL360",
  "CL390",
  "CL420",
  "CL460",
  "CL520",
  "H330SP",
  "H330CL",
  "H360",
  "H390",
  "H420",
  "H520",
  "H660",
  "H760",
  "H820",
  "SP330",
  "SP360",
  "SP390",
  "SP420",
  "SP520",
  "SP560",
  "SP660",
  "SP680",
  "SP820",
  "SP900",
]);

const clientWebp = (code) => `./images/boats/${code}.webp`;

const resolveImage = (code, fallback) =>
  CLIENT_IMAGE_MODELS.has(code) ? clientWebp(code) : normalizePublicPath(fallback);

/**
 * ALL_MODELS is the single source of truth for catalog rendering.
 * Uses seriesId (not translated labels).
 */
export const ALL_MODELS = [
  // Classic
  createModel("CL330", "classic", resolveImage("CL330", IMG_CLASSIC)),
  createModel("CL360", "classic", resolveImage("CL360", IMG_CLASSIC)),
  createModel("CL390", "classic", resolveImage("CL390", IMG_CLASSIC)),
  createModel("CL420", "classic", resolveImage("CL420", IMG_CLASSIC)),
  createModel("CL460", "classic", resolveImage("CL460", IMG_CLASSIC)),
  createModel("CL520", "classic", resolveImage("CL520", IMG_CLASSIC)),

  // Sport
  createModel("SP330", "sport", resolveImage("SP330", IMG_SPORT)),
  createModel("SP360", "sport", resolveImage("SP360", IMG_SPORT)),
  createModel("SP390", "sport", resolveImage("SP390", IMG_SPORT)),
  createModel("SP420", "sport", resolveImage("SP420", IMG_SPORT)),
  createModel("SP460", "sport", resolveImage("SP460", IMG_SPORT)),
  createModel("SP520", "sport", resolveImage("SP520", IMG_SPORT)),
  {
    id: "sp560",
    name: "SP560",
    length: "5.6m",
    seriesId: "sport",
    imageUrl: resolveImage("SP560", IMG_SP560),
    description:
      "The SP560 defines versatility with its sleek grey profile, stainless steel roll bar, and premium teak decking. Equipped with an ergonomic console and ample seating, it is perfect for both high-performance runs and family leisure.",
  },
  createModel("SP660", "sport", resolveImage("SP660", IMG_SPORT)),
  createModel("SP680", "sport", resolveImage("SP680", IMG_SPORT)),
  createModel("SP820", "sport", resolveImage("SP820", IMG_SPORT)),
  createModel("SP900", "sport", resolveImage("SP900", IMG_SPORT)),

  // Hybrid
  createModel("H330CL", "hybrid", resolveImage("H330CL", IMG_HYBRID)),
  createModel("H330", "hybrid", resolveImage("H330SP", IMG_HYBRID)), // image code differs
  createModel("H360SP", "hybrid", resolveImage("H360", IMG_HYBRID)),
  createModel("H390", "hybrid", resolveImage("H390", IMG_HYBRID)),
  createModel("H420", "hybrid", resolveImage("H420", IMG_HYBRID)),
  createModel("H520", "hybrid", resolveImage("H520", IMG_HYBRID)),
  createModel("H660", "hybrid", resolveImage("H660", IMG_HYBRID)),
  createModel("H760", "hybrid", resolveImage("H760", IMG_HYBRID)),
  createModel("H820", "hybrid", resolveImage("H820", IMG_HYBRID)),

  // Patrol
  createModel("P520", "patrol", IMG_PATROL),
  createModel("P540", "patrol", IMG_PATROL),
  createModel("P560", "patrol", IMG_PATROL),
  createModel("P600", "patrol", IMG_PATROL),
  createModel("P660", "patrol", IMG_PATROL),
  createModel("P670", "patrol", IMG_PATROL),
  createModel("P760", "patrol", IMG_PATROL),
  createModel("P860", "patrol", IMG_PATROL),
];

// Global min/max for length slider
const lengths = ALL_MODELS.map((m) => getLengthValue(m.length)).filter((n) => Number.isFinite(n));
export const GLOBAL_MIN_LENGTH = Math.floor(Math.min(...lengths) * 10) / 10;
export const GLOBAL_MAX_LENGTH = Math.ceil(Math.max(...lengths) * 10) / 10;
