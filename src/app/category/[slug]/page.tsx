import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { categories, getCategoryBySlug, queryProducts } from "@/lib/products";
import { filtersFromSearchParams } from "@/lib/query-from-params";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductFiltersPanel } from "@/components/product/ProductFilters";
import { SortBar } from "@/components/product/SortBar";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return { title: "Category" };
  return {
    title: cat.name,
    description: cat.description,
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const cat = getCategoryBySlug(slug);
  if (!cat) notFound();

  const spObj = await searchParams;
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(spObj)) {
    if (typeof v === "string") sp.set(k, v);
    else if (Array.isArray(v) && v[0]) sp.set(k, v[0]);
  }

  const filters = filtersFromSearchParams(sp, { category: slug });
  const result = queryProducts(filters);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-4 text-xs text-stone-500">
        <Link href="/" className="hover:text-amber-800">
          Home
        </Link>
        <span className="mx-1.5">/</span>
        <span className="text-stone-800">{cat.name}</span>
      </nav>

      <div
        className={`mb-6 overflow-hidden rounded-2xl bg-gradient-to-r ${cat.imageGradient} p-6 sm:p-8`}
      >
        <h1 className="font-serif text-3xl font-bold text-stone-900">
          {cat.name}
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-stone-700">{cat.description}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[240px_1fr]">
        <Suspense fallback={null}>
          <ProductFiltersPanel />
        </Suspense>
        <div className="space-y-4">
          <Suspense fallback={null}>
            <SortBar total={result.total} />
          </Suspense>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3">
            {result.items.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
          {result.items.length === 0 && (
            <p className="py-12 text-center text-sm text-stone-500">
              No products in this filter. Try clearing filters.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
