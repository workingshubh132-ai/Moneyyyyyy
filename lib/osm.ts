import { OSM_CATEGORIES, buildOverpassQuery, type OsmCategoryKey, type BoundingBox } from "@/lib/osmCategories";

export class GeocodeNotFoundError extends Error {
  constructor(location: string) {
    super(`Couldn't find a location matching "${location}".`);
    this.name = "GeocodeNotFoundError";
  }
}

export class OsmSearchError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "OsmSearchError";
  }
}

export type OsmResult = {
  externalId: string;
  businessName: string;
  category: string;
  phone: string | null;
  address: string | null;
  hasWebsite: boolean;
  websiteUri: string | null;
};

// Single-user local tool doing at most one search per button click, so
// Nominatim's ~1 req/sec usage-policy ceiling is a non-issue here -- no
// client-side rate limiter needed. Personalize the contact if this tool is
// ever deployed publicly or used at higher volume.
const NOMINATIM_USER_AGENT = "LeadLaunch/0.1 (local dev tool; contact: you@example.com)";

async function geocodeLocation(location: string): Promise<BoundingBox> {
  const url = new URL("https://nominatim.openstreetmap.org/search");
  url.searchParams.set("q", location);
  url.searchParams.set("format", "json");
  url.searchParams.set("limit", "1");

  let res: Response;
  try {
    res = await fetch(url, {
      headers: { "User-Agent": NOMINATIM_USER_AGENT },
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw new OsmSearchError("Couldn't reach the geocoding service. Try again in a minute.");
  }

  if (!res.ok) {
    throw new OsmSearchError(`Geocoding failed (${res.status}). Try again in a minute.`);
  }

  const data = (await res.json()) as Array<{ boundingbox: [string, string, string, string] }>;
  if (data.length === 0) {
    throw new GeocodeNotFoundError(location);
  }

  // Nominatim's boundingbox order is [min_lat, max_lat, min_lon, max_lon] --
  // different from the (south, west, north, east) order Overpass expects.
  const [minLat, maxLat, minLon, maxLon] = data[0].boundingbox;
  return {
    south: Number(minLat),
    north: Number(maxLat),
    west: Number(minLon),
    east: Number(maxLon),
  };
}

type OverpassElement = {
  type: "node" | "way" | "relation";
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
};

function formatAddress(tags: Record<string, string>): string | null {
  const streetPart = [tags["addr:housenumber"], tags["addr:street"]].filter(Boolean).join(" ");
  const parts = [streetPart, tags["addr:city"], tags["addr:state"]].filter(Boolean);
  return parts.length > 0 ? parts.join(", ") : null;
}

export async function searchOsmBusinesses(
  categoryKey: OsmCategoryKey,
  location: string,
): Promise<OsmResult[]> {
  const bbox = await geocodeLocation(location);
  const query = buildOverpassQuery(categoryKey, bbox);

  let res: Response;
  try {
    res = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `data=${encodeURIComponent(query)}`,
      signal: AbortSignal.timeout(25_000),
    });
  } catch {
    throw new OsmSearchError("OpenStreetMap search is temporarily unavailable. Try again in a minute.");
  }

  if (!res.ok) {
    throw new OsmSearchError(`OpenStreetMap search failed (${res.status}). Try again in a minute.`);
  }

  const data = (await res.json()) as { elements?: OverpassElement[] };
  const categoryLabel = OSM_CATEGORIES[categoryKey].label;

  const results: OsmResult[] = [];
  for (const el of data.elements ?? []) {
    const tags = el.tags ?? {};
    const businessName = tags.name;
    // Elements with no name tag aren't actionable leads -- skip them.
    if (!businessName) continue;

    const websiteUri = tags.website ?? tags["contact:website"] ?? null;

    results.push({
      externalId: `osm:${el.type}:${el.id}`,
      businessName,
      category: categoryLabel,
      phone: tags.phone ?? tags["contact:phone"] ?? null,
      address: formatAddress(tags),
      hasWebsite: Boolean(websiteUri),
      websiteUri,
    });
  }

  return results;
}
