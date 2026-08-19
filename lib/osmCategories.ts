export type OsmCategoryKey =
  | "dental"
  | "nail"
  | "auto"
  | "plumb"
  | "yoga"
  | "gym"
  | "restaurant"
  | "salon";

type OsmCategoryDef = {
  label: string;
  /** AND-ed together in the Overpass query. */
  tagFilters: Array<[key: string, value: string]>;
};

/**
 * Keys deliberately match the substring keys in lib/categoryDefaults.ts
 * (dental/nail/auto/plumb/yoga/gym/restaurant/salon) so a category picked
 * here lines up with the demo generator's category matching later.
 */
export const OSM_CATEGORIES: Record<OsmCategoryKey, OsmCategoryDef> = {
  dental: { label: "Dental Clinic", tagFilters: [["amenity", "dentist"]] },
  // OSM has no dedicated nail-salon tag -- shop=beauty is the closest broad match.
  nail: { label: "Nail Salon", tagFilters: [["shop", "beauty"]] },
  auto: { label: "Auto Repair Shop", tagFilters: [["shop", "car_repair"]] },
  plumb: { label: "Plumbing", tagFilters: [["craft", "plumber"]] },
  // Weak coverage: only matches elements tagged both leisure=fitness_centre and sport=yoga.
  yoga: {
    label: "Yoga Studio",
    tagFilters: [
      ["leisure", "fitness_centre"],
      ["sport", "yoga"],
    ],
  },
  gym: { label: "Gym", tagFilters: [["leisure", "fitness_centre"]] },
  restaurant: { label: "Restaurant", tagFilters: [["amenity", "restaurant"]] },
  salon: { label: "Hair Salon", tagFilters: [["shop", "hairdresser"]] },
};

export type BoundingBox = { south: number; west: number; north: number; east: number };

export function buildOverpassQuery(categoryKey: OsmCategoryKey, bbox: BoundingBox): string {
  const filters = OSM_CATEGORIES[categoryKey].tagFilters
    .map(([key, value]) => `["${key}"="${value}"]`)
    .join("");
  const bboxStr = `${bbox.south},${bbox.west},${bbox.north},${bbox.east}`;
  return `[out:json][timeout:25];\nnwr${filters}(${bboxStr});\nout center tags;`;
}
