"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import type { SortOption } from "@/lib/types";

const OPTIONS: { value: SortOption; label: string }[] = [
  { value: "relevance", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Customer Rating" },
  { value: "discount", label: "Discount" },
  { value: "newest", label: "Newest" },
];

export function SortBar({ total }: { total: number }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const sort = (searchParams.get("sort") as SortOption) || "relevance";

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 bg-white px-4 py-3 shadow-sm">
      <p className="text-sm text-stone-600">
        <span className="font-semibold text-stone-900">{total}</span> results
      </p>
      <label className="flex items-center gap-2 text-sm text-stone-700">
        Sort by
        <select
          value={sort}
          onChange={(e) => {
            const params = new URLSearchParams(searchParams.toString());
            const v = e.target.value;
            if (v === "relevance") params.delete("sort");
            else params.set("sort", v);
            params.delete("page");
            const qs = params.toString();
            router.push(qs ? `${pathname}?${qs}` : pathname);
          }}
          className="rounded-lg border border-stone-300 bg-white px-2 py-1.5 text-sm font-medium outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
        >
          {OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      </label>
    </div>
  );
}
