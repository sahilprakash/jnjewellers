import type { Metal, Occasion, ProductFilters, SortOption } from "./types";

export function filtersFromSearchParams(
  sp: URLSearchParams,
  defaults: Partial<ProductFilters> = {}
): ProductFilters {
  const price = sp.get("price");
  let minPrice = defaults.minPrice;
  let maxPrice = defaults.maxPrice;
  if (price) {
    const [min, max] = price.split("-").map(Number);
    if (!Number.isNaN(min)) minPrice = min;
    if (!Number.isNaN(max)) maxPrice = max;
  }

  const metal = sp.get("metal");
  const occasion = sp.get("occasion");
  const rating = sp.get("rating");
  const sort = (sp.get("sort") as SortOption) || defaults.sort || "relevance";
  const page = Number(sp.get("page") || defaults.page || 1);
  const q = sp.get("q") || defaults.query;

  return {
    category: sp.get("category") || defaults.category,
    metal: metal ? (metal.split(",") as Metal[]) : defaults.metal,
    occasion: occasion ? (occasion.split(",") as Occasion[]) : defaults.occasion,
    minPrice,
    maxPrice,
    minRating: rating ? Number(rating) : defaults.minRating,
    inStockOnly: sp.get("inStock") === "1" || defaults.inStockOnly,
    query: q ?? undefined,
    sort,
    page: Number.isFinite(page) && page > 0 ? page : 1,
    pageSize: defaults.pageSize ?? 12,
  };
}
