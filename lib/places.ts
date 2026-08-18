export class PlacesNotConfiguredError extends Error {
  constructor() {
    super("GOOGLE_PLACES_API_KEY is not configured.");
    this.name = "PlacesNotConfiguredError";
  }
}

export type PlacesResult = {
  placeId: string;
  businessName: string;
  category: string;
  phone: string | null;
  address: string | null;
  hasWebsite: boolean;
  websiteUri: string | null;
};

const FIELD_MASK = [
  "places.id",
  "places.displayName",
  "places.formattedAddress",
  "places.nationalPhoneNumber",
  "places.internationalPhoneNumber",
  "places.websiteUri",
  "places.primaryType",
  "places.types",
].join(",");

type PlacesApiPlace = {
  id: string;
  displayName?: { text?: string };
  formattedAddress?: string;
  nationalPhoneNumber?: string;
  internationalPhoneNumber?: string;
  websiteUri?: string;
  primaryType?: string;
  types?: string[];
};

export async function searchPlaces(query: string): Promise<PlacesResult[]> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  if (!apiKey) throw new PlacesNotConfiguredError();

  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey,
      "X-Goog-FieldMask": FIELD_MASK,
    },
    body: JSON.stringify({ textQuery: query }),
  });

  if (!res.ok) {
    const errorBody = await res.text();
    throw new Error(`Google Places search failed (${res.status}): ${errorBody}`);
  }

  const data = (await res.json()) as { places?: PlacesApiPlace[] };

  return (data.places ?? []).map((place) => ({
    placeId: place.id,
    businessName: place.displayName?.text ?? "Unknown business",
    category: place.primaryType ?? place.types?.[0] ?? "business",
    phone: place.nationalPhoneNumber ?? place.internationalPhoneNumber ?? null,
    address: place.formattedAddress ?? null,
    hasWebsite: Boolean(place.websiteUri),
    websiteUri: place.websiteUri ?? null,
  }));
}
