"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ALL_METALS, ALL_OCCASIONS, PRICE_BUCKETS } from "@/lib/products";
import type { Metal, Occasion } from "@/lib/types";

function toggleParam(
  current: string | null,
  value: string
): string | undefined {
  const set = new Set((current ?? "").split(",").filter(Boolean));
  if (set.has(value)) set.delete(value);
  else set.add(value);
  const next = Array.from(set).join(",");
  return next || undefined;
}

export function ProductFiltersPanel() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const update = (key: string, value: string | undefined) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value == null || value === "") params.delete(key);
    else params.set(key, value);
    params.delete("page");
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname);
  };

  const metals = (searchParams.get("metal") ?? "").split(",").filter(Boolean);
  const occasions = (searchParams.get("occasion") ?? "")
    .split(",")
    .filter(Boolean);
  const price = searchParams.get("price") ?? "";
  const minRating = searchParams.get("rating") ?? "";
  const inStock = searchParams.get("inStock") === "1";

  return (
    <aside className="space-y-6 rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wide text-stone-800">
          Filters
        </h2>
        <button
          type="button"
          onClick={() => router.push(pathname)}
          className="text-xs font-medium text-amber-800 hover:underline"
        >
          Clear all
        </button>
      </div>

      <FilterGroup title="Price">
        {PRICE_BUCKETS.map((b) => {
          const key = `${b.min}-${b.max}`;
          return (
            <label key={key} className="flex cursor-pointer items-center gap-2">
              <input
                type="radio"
                name="price"
                checked={price === key}
                onChange={() => update("price", key)}
                className="accent-amber-600"
              />
              <span className="text-sm text-stone-700">{b.label}</span>
            </label>
          );
        })}
        {price && (
          <button
            type="button"
            onClick={() => update("price", undefined)}
            className="text-xs text-stone-500 hover:underline"
          >
            Clear price
          </button>
        )}
      </FilterGroup>

      <FilterGroup title="Metal">
        {ALL_METALS.map((m) => (
          <label key={m} className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={metals.includes(m)}
              onChange={() =>
                update(
                  "metal",
                  toggleParam(searchParams.get("metal"), m as Metal)
                )
              }
              className="accent-amber-600"
            />
            <span className="text-sm text-stone-700">{m}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Occasion">
        {ALL_OCCASIONS.map((o) => (
          <label key={o} className="flex cursor-pointer items-center gap-2">
            <input
              type="checkbox"
              checked={occasions.includes(o)}
              onChange={() =>
                update(
                  "occasion",
                  toggleParam(searchParams.get("occasion"), o as Occasion)
                )
              }
              className="accent-amber-600"
            />
            <span className="text-sm text-stone-700">{o}</span>
          </label>
        ))}
      </FilterGroup>

      <FilterGroup title="Customer Rating">
        {[4, 3].map((r) => (
          <label key={r} className="flex cursor-pointer items-center gap-2">
            <input
              type="radio"
              name="rating"
              checked={minRating === String(r)}
              onChange={() => update("rating", String(r))}
              className="accent-amber-600"
            />
            <span className="text-sm text-stone-700">{r}★ & above</span>
          </label>
        ))}
      </FilterGroup>

      <label className="flex cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          checked={inStock}
          onChange={() => update("inStock", inStock ? undefined : "1")}
          className="accent-amber-600"
        />
        <span className="text-sm font-medium text-stone-700">In stock only</span>
      </label>
    </aside>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="border-t border-stone-100 pt-4">
      <h3 className="mb-2 text-sm font-semibold text-stone-900">{title}</h3>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
