// Centralized helper for dynamic image loading by food/category name.
// Place this file where screens/components can import it.

export type FoodImageMapperInput = string;

const NORMALIZE = (s: string) =>
  (s || "").trim().toLowerCase().replace(/&/g, "and").replace(/\s+/g, " ");

// High-quality relevant image sources.
// - Prefer stable URLs.
// - Add more mappings over time as new items appear.
const FOOD_IMAGE_MAP: Record<string, string> = {
  // Momo
  "veg steamed momo":
    "https://images.unsplash.com/photo-1604909052743-94b6d26b4d7e?auto=format&fit=crop&w=1200&q=80",
  "chicken steamed momo":
    "https://images.unsplash.com/photo-1604908554024-6cfa0f6a3d2c?auto=format&fit=crop&w=1200&q=80",
  "paneer momo":
    "https://images.unsplash.com/photo-1617191515871-39f8a37fdc6a?auto=format&fit=crop&w=1200&q=80",
  "fried chicken momo":
    "https://images.unsplash.com/photo-1598514982886-0b4b7b0e3f2d?auto=format&fit=crop&w=1200&q=80",
  "buff momo":
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80",
  "jhol momo":
    "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80",

  // Chaumin
  "veg chaumin":
    "https://images.unsplash.com/photo-1546542532-3f25a4baf7c3?auto=format&fit=crop&w=1200&q=80",
  "chicken chaumin":
    "https://images.unsplash.com/photo-1604908176997-125f25cc5000?auto=format&fit=crop&w=1200&q=80",
  "egg chaumin":
    "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1200&q=80",
  "mixed chaumin":
    "https://images.unsplash.com/photo-1606755962773-1e1c5a0f0d2e?auto=format&fit=crop&w=1200&q=80",

  // Thali
  "veg thali":
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80",
  "chicken thali":
    "https://images.unsplash.com/photo-1604908554044-6bff0c2d8d1c?auto=format&fit=crop&w=1200&q=80",
  "nepali dal bhat":
    "https://images.unsplash.com/photo-1604908554044-6bff0c2d8d1c?auto=format&fit=crop&w=1200&q=80",

  // Drinks
  "masala chai": "https://www.istockphoto.com/photos/masala-chai",
  "sweet lassi":
    "https://images.unsplash.com/photo-1626203432391-3dd4b3a3d2c4?auto=format&fit=crop&w=1200&q=80",
  "fresh lime soda":
    "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?auto=format&fit=crop&w=1200&q=80",
  "fresh lime":
    "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?auto=format&fit=crop&w=1200&q=80",

  // Categories (fallbacks by broad category)
  momo: "https://images.unsplash.com/photo-1604909052743-94b6d26b4d7e?auto=format&fit=crop&w=1200&q=80",
  chaumin:
    "https://images.unsplash.com/photo-1546542532-3f25a4baf7c3?auto=format&fit=crop&w=1200&q=80",
  thali:
    "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=1200&q=80",
  drinks:
    "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?auto=format&fit=crop&w=1200&q=80",
};

// Robust fallback (generic high-quality food shot)
const FALLBACK_IMAGE_URL =
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1200&q=80";

/**
 * Returns an image URL matching the provided food/category name.
 *
 * Matching strategy:
 * 1) Exact normalized name lookup
 * 2) Contains-based lookup (handles minor naming differences)
 * 3) Category keyword fallback
 * 4) Generic fallback
 */
export function foodImageMapper(itemName: FoodImageMapperInput): string {
  const name = NORMALIZE(itemName);

  if (!name) return FALLBACK_IMAGE_URL;

  // 1) Exact match
  if (FOOD_IMAGE_MAP[name]) return FOOD_IMAGE_MAP[name];

  // 2) Contains match
  for (const key of Object.keys(FOOD_IMAGE_MAP)) {
    if (!key) continue;
    if (name.includes(key)) return FOOD_IMAGE_MAP[key];
  }

  // 3) Category keyword fallback
  if (name.includes("momo")) return FOOD_IMAGE_MAP["momo"];
  if (name.includes("chaumin")) return FOOD_IMAGE_MAP["chaumin"];
  if (name.includes("thali")) return FOOD_IMAGE_MAP["thali"];
  if (
    name.includes("chai") ||
    name.includes("lassi") ||
    name.includes("soda")
  ) {
    return FOOD_IMAGE_MAP["drinks"];
  }

  // 4) Fallback
  return FALLBACK_IMAGE_URL;
}
