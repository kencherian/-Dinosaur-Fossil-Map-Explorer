import { PaleoData, SiteMarker } from "../types";
import { DINOSAUR_DB, DinosaurDatabaseEntry } from "../data/dinosaurData";

// In-memory cache to prevent redundant API calls for the same taxa/sites
const blueprintCache: Record<string, string> = {};
const textDataCache: Record<string, DinosaurDatabaseEntry> = {};

/**
 * Generic retry wrapper for API calls to handle quota limits and transient errors.
 */
const withRetry = async <T>(fn: () => Promise<T>, maxRetries = 4, initialDelay = 4000): Promise<T> => {
  let lastError: any;
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error: any) {
      lastError = error;
      const errorMsg = error?.message?.toLowerCase() || "";
      const isQuotaError =
        errorMsg.includes("429") ||
        error?.status === 429 ||
        errorMsg.includes("exhausted") ||
        errorMsg.includes("quota");

      if (isQuotaError && attempt < maxRetries - 1) {
        const jitter = Math.random() * 2000;
        const delay = initialDelay * Math.pow(3, attempt) + jitter;
        console.warn(
          `Quota reached (429). Retrying in ${Math.round(delay)}ms (Attempt ${attempt + 1}/${maxRetries})...`
        );
        await new Promise((resolve) => setTimeout(resolve, delay));
        continue;
      }
      throw error;
    }
  }
  throw lastError;
};

/**
 * GEMINI API (Server-side proxy): Fetches live data for a specific dinosaur using Structured Outputs.
 */
export const generateLiveDinosaurData = async (query: string): Promise<DinosaurDatabaseEntry | null> => {
  const normalizedQuery = query.toLowerCase().trim();
  if (textDataCache[normalizedQuery]) {
    return textDataCache[normalizedQuery];
  }

  return withRetry(async () => {
    const response = await fetch("/api/dinosaur-data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${response.status}`);
    }

    const result = await response.json();
    if (result?.data) {
      textDataCache[normalizedQuery] = result.data as DinosaurDatabaseEntry;
      return result.data as DinosaurDatabaseEntry;
    }
    return null;
  });
};

/**
 * GEMINI API (with local fallback): Finds site markers for a specific dinosaur.
 */
export const fetchSitesForQuery = async (query: string): Promise<SiteMarker[]> => {
  let dino = null;
  try {
    dino = await generateLiveDinosaurData(query);
  } catch (err) {
    console.error("Live data fetch failed, using fallback", err);
  }

  if (!dino) {
    dino = DINOSAUR_DB.find((d) => d.name.toLowerCase() === query.toLowerCase().trim()) || null;
  }

  if (!dino) return [];

  return dino.sites.map((site, index) => ({
    name: site.name,
    lat: site.coordinates.lat,
    lng: site.coordinates.lng,
    id: `${dino.name.replace(/\s/g, "-")}-${index}`,
  }));
};

/**
 * GEMINI API (with local fallback): Retrieves full PaleoData for a site/dino combo.
 */
export const fetchPaleoData = async (siteName: string, speciesName: string): Promise<PaleoData | null> => {
  let dino = null;
  try {
    dino = await generateLiveDinosaurData(speciesName);
  } catch (err) {
    console.error("Live data fetch failed, using fallback", err);
  }

  if (!dino) {
    dino = DINOSAUR_DB.find((d) => d.name.toLowerCase() === speciesName.toLowerCase().trim()) || null;
  }

  if (!dino) return null;

  const site = dino.sites.find((s) => s.name === siteName) || dino.sites[0];

  return {
    name: site.name,
    coordinates: site.coordinates,
    summary: dino.summary,
    geologicalContext: site.geologicalContext,
    stats: site.stats,
    metadata: dino.metadata,
    features: site.inventory,
  };
};

/**
 * GEMINI API (Server-side proxy): Generates a technical scientific illustration.
 */
export const generateTaxaBlueprint = async (taxaName: string): Promise<string | null> => {
  if (blueprintCache[taxaName]) {
    return blueprintCache[taxaName];
  }

  return withRetry(async () => {
    const response = await fetch("/api/taxa-blueprint", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ taxaName }),
    });

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}));
      throw new Error(errData.error || `HTTP error ${response.status}`);
    }

    const result = await response.json();
    if (result?.url) {
      blueprintCache[taxaName] = result.url;
      return result.url;
    }
    return null;
  });
};
