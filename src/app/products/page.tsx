import { Suspense } from "react";
import Link from "next/link";
import { queryProducts } from "@/lib/products";
import { filtersFromSearchParams } from "@/lib/query-from-params";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductFiltersPanel } from "@/components/product/ProductFilters";
import { SortBar } from "@/components/product/SortBar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "All Jewellery",
  description:
    "Browse gold, diamond, silver and platinum jewellery. Filter by metal, price, occasion and more.",
};

type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };

export default async function ProductsPage({ searchParams }: Props) {
  const spObj = await searchParams;
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(spObj)) {
    if (typeof v === "string") sp.set(k, v);
    else if (Array.isArray(v) && v[0]) sp.set(k, v[0]);
  }

  const filters = filtersFromSearchParams(sp);
  const result = queryProducts(filters);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-4 text-xs text-stone-500">
        <Link href="/" className="hover:text-amber-800">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-stone-800">All Jewellery</span>
      </nav>

      <h1 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
        All Jewellery
      </h1>
      <p className="mt-1 text-sm text-stone-500">
        Marketplace-style browsing with smart filters — find your perfect piece
        fast.
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_1fr]">
        <Suspense fallback={<div className="h-64 animate-pulse rounded-xl bg-stone-200" />}>
          <ProductFiltersPanel />
        </Suspense>

        <div className="space-y-4">
          <Suspense fallback={null}>
            <SortBar total={result.total} />
          </Suspense>

          {result.items.length === 0 ? (
            <div className="rounded-xl border border-dashed border-stone-300 bg-white p-12 text-center">
              <p className="font-medium text-stone-800">No products match</p>
              <p className="mt-1 text-sm text-stone-500">
                Try clearing filters or searching something else.
              </p>
              <Link
                href="/products"
                className="mt-4 inline-block text-sm font-semibold text-amber-800 hover:underline"
              >
                Reset filters
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
              {result.items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}

          {result.totalPages > 1 && (
            <Pagination
              page={result.page}
              totalPages={result.totalPages}
              baseQuery={sp}
            />
          )}
        </div>
      </div>
    </div>
  );
}

function Pagination({
  page,
  totalPages,
  baseQuery,
}: {
  page: number;
  totalPages: number;
  baseQuery: URLSearchParams;
}) {
  const hrefFor = (p: number) => {
    const q = new URLSearchParams(baseQuery.toString());
    if (p <= 1) q.delete("page");
    else q.set("page", String(p));
    const s = q.toString();
    return s ? `/products?${s}` : "/products";
  };

  return (
    <div className="flex items-center justify-center gap-2 pt-4">
      {page > 1 && (
        <Link
          href={hrefFor(page - 1)}
          className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm hover:bg-stone-50"
        >
          Previous
        </Link>
      )}
      <span className="text-sm text-stone-600">
        Page {page} of {totalPages}
      </span>
      {page < totalPages && (
        <Link
          href={hrefFor(page + 1)}
          className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm hover:bg-stone-50"
        >
          Next
        </Link>
      )}
    </div>
  );
}
