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
 * Titles/descriptions shown to users must come from Home V2  *
 * NOTE: These series images may be used by other sections (e.g., series cards).
 * Boat *model* cards/modals must NOT fall back to these images.
 */
const normalizePublicPath = (p) => {
  if (!p) return p;
  if (p.startsWith("./")) return p.replace("./", "/");
  return p;
};

export const BOAT_SERIES = [
  { id: "classic", legacyTitle: "Classic", imageUrl: normalizePublicPath("./images/boats/cl520/image1.webp") },
  { id: "sport", legacyTitle: "Sport", imageUrl: normalizePublicPath("./images/boats/sp560/image1.webp") },
  { id: "hybrid", legacyTitle: "Hybrid", imageUrl: normalizePublicPath("./images/boats/h760/image1.webp") },
  { id: "patrol", legacyTitle: "Patrol", imageUrl: normalizePublicPath("./images/boats/p540/image1.webp") },
];

export const SERIES_TITLE_TO_ID = BOAT_SERIES.reduce((acc, s) => {
  acc[s.legacyTitle] = s.id;
  acc[s.id] = s.id;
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

const boatSlug = (code) => String(code || "").toLowerCase();

/**
 * Model length calculation
 * - Normal codes: 330 => 3.3m, 1000 => 10.0m
 * - SP20 is an edge case in the spreadsheet (20ft) => ~6.1m
 */
const lengthFromCode = (code) => {
  const numPart = String(code || "").replace(/\D/g, "");
  const raw = parseInt(numPart || "0", 10);
  if (!Number.isFinite(raw) || raw <= 0) return "0.0m";

  const meters = raw < 100 ? raw * 0.3048 : raw / 100;
  return `${meters.toFixed(1)}m`;
};

// Convention-based folder + filenames in /public:
// public/images/boats/<boatSlug>/image1.webp ... image4.webp
export const boatImagePath = (code, index = 1) => `/images/boats/${boatSlug(code)}/image${index}.webp`;
export const boatGalleryBasePath = (code) => `/images/boats/${boatSlug(code)}`;

const createModel = (code, seriesId, extra = {}) => {
  return {
    id: boatSlug(code),
    name: code,
    length: lengthFromCode(code),
    seriesId,
    // Card cover must always be image1.webp (no fallbacks to other boat images)
    imageUrl: boatImagePath(code, 1),
    galleryBasePath: boatGalleryBasePath(code),
    ...extra,
  };
};

/**
 * ALL_MODELS is the single source of truth for catalog rendering.
 * IMPORTANT: Model names MUST match the client's spreadsheet exactly.
 */
export const ALL_MODELS = [
  // Classic (Spreadsheet-accurate)
  createModel("CL330", "classic"),
  createModel("CL360", "classic"),
  createModel("CL390", "classic"),
  createModel("CL420", "classic"),
  createModel("CL460", "classic"),
  createModel("CL520", "classic"),

  // Sport (Spreadsheet-accurate)
  createModel("SP330", "sport"),
  createModel("SP360", "sport"),
  createModel("SP390", "sport"),
  createModel("SP420", "sport"),
  createModel("SP460", "sport"), //no images
  createModel("SP520", "sport"), //no images
  createModel("SP560", "sport"),
  createModel("SP600", "sport"), //changed from 20
  createModel("SP660", "sport"),
  createModel("SP680", "sport"),
   //sp 760 not mentioned in the sheet, folder exists.
  createModel("SP820", "sport"),
  createModel("SP900", "sport"),

  // Hybrid (Spreadsheet-accurate)
  //image folder renamed h330SP and 330CL Properly (h330CL --> h330 (for website temporarily))
  createModel("H330CL", "hybrid"), //H330M --> H330CL
  createModel("H330SP", "hybrid"), //H330 --> H330SP
  createModel("H360", "hybrid"),
  createModel("H390", "hybrid"),
  createModel("H420", "hybrid"),
  createModel("H520", "hybrid"),
  createModel("H660", "hybrid"),
  createModel("H760", "hybrid"),
  createModel("H820", "hybrid"), //no images

  // Patrol (Spreadsheet-accurate)
  // createModel("P520", "patrol"), //no images //not publishing this model
  createModel("P540", "patrol"),
  createModel("P560", "patrol"),
  createModel("P600", "patrol"),
  createModel("P660", "patrol"),
  createModel("P670", "patrol"), //no images
  createModel("P760", "patrol"), //no images
  createModel("P860", "patrol"), //no images
  createModel("P1000", "patrol"),
];

// Global min/max for length slider
const lengths = ALL_MODELS.map((m) => getLengthValue(m.length)).filter((n) => Number.isFinite(n));
export const GLOBAL_MIN_LENGTH = Math.floor(Math.min(...lengths) * 10) / 10;
export const GLOBAL_MAX_LENGTH = Math.ceil(Math.max(...lengths) * 10) / 10;
