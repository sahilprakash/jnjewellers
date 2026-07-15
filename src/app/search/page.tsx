import { Suspense } from "react";
import Link from "next/link";
import { queryProducts } from "@/lib/products";
import { filtersFromSearchParams } from "@/lib/query-from-params";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductFiltersPanel } from "@/components/product/ProductFilters";
import { SortBar } from "@/components/product/SortBar";
import type { Metadata } from "next";

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  return {
    title: q ? `Search: ${q}` : "Search",
  };
}

export default async function SearchPage({ searchParams }: Props) {
  const spObj = await searchParams;
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(spObj)) {
    if (typeof v === "string") sp.set(k, v);
    else if (Array.isArray(v) && v[0]) sp.set(k, v[0]);
  }
  const q = sp.get("q") ?? "";
  const filters = filtersFromSearchParams(sp, { query: q });
  const result = queryProducts(filters);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-4 text-xs text-stone-500">
        <Link href="/" className="hover:text-amber-800">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-stone-800">Search</span>
      </nav>

      <h1 className="font-serif text-2xl font-bold text-stone-900">
        {q ? (
          <>
            Results for <span className="text-amber-800">&ldquo;{q}&rdquo;</span>
          </>
        ) : (
          "Search jewellery"
        )}
      </h1>

      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
        <Suspense fallback={null}>
          <ProductFiltersPanel />
        </Suspense>
        <div className="space-y-4">
          <Suspense fallback={null}>
            <SortBar total={result.total} />
          </Suspense>
          {result.items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-stone-300 bg-white p-12 text-center">
              <p className="font-medium text-stone-800">No matches found</p>
              <p className="mt-1 text-sm text-stone-500">
                Try &ldquo;gold ring&rdquo;, &ldquo;diamond&rdquo;, or
                &ldquo;mangalsutra&rdquo;
              </p>
              <Link
                href="/products"
                className="mt-4 inline-block text-sm font-semibold text-amber-800 hover:underline"
              >
                Browse all products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
              {result.items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
