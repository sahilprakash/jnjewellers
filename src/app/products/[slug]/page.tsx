import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getProductBySlug,
  getRelatedProducts,
  getCategoryBySlug,
  products,
} from "@/lib/products";
import { formatINR, formatNumber } from "@/lib/format";
import { StarRating } from "@/components/ui/StarRating";
import { ProductImage } from "@/components/ui/ProductImage";
import { ProductCard } from "@/components/product/ProductCard";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { Check, Shield, Truck, RefreshCw } from "lucide-react";
import type { Metadata } from "next";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product not found" };
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.categorySlug);
  const related = getRelatedProducts(product, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <nav className="mb-4 flex flex-wrap items-center gap-1 text-xs text-stone-500">
        <Link href="/" className="hover:text-amber-800">
          Home
        </Link>
        <span>/</span>
        {category && (
          <>
            <Link
              href={`/category/${category.slug}`}
              className="hover:text-amber-800"
            >
              {category.name}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="line-clamp-1 text-stone-800">{product.name}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
          <ProductImage
            name={product.name}
            categorySlug={product.categorySlug}
            gradient={product.imageGradient}
            large
            className="aspect-square w-full"
          />
        </div>

        <div>
          <p className="text-sm font-medium uppercase tracking-wide text-stone-500">
            {product.brand}
          </p>
          <h1 className="mt-1 font-serif text-3xl font-bold text-stone-900">
            {product.name}
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <StarRating rating={product.rating} size="md" showValue />
            <span className="text-sm text-stone-500">
              {formatNumber(product.reviewCount)} ratings
            </span>
            {product.isBestseller && (
              <span className="rounded bg-amber-100 px-2 py-0.5 text-xs font-semibold text-amber-900">
                #Bestseller
              </span>
            )}
          </div>

          <div className="mt-5 border-t border-b border-stone-200 py-4">
            <div className="flex flex-wrap items-baseline gap-2">
              <span className="text-3xl font-bold text-stone-900">
                {formatINR(product.price)}
              </span>
              {product.mrp > product.price && (
                <>
                  <span className="text-lg text-stone-400 line-through">
                    {formatINR(product.mrp)}
                  </span>
                  <span className="text-sm font-semibold text-emerald-700">
                    Save {product.discountPercent}% (
                    {formatINR(product.mrp - product.price)})
                  </span>
                </>
              )}
            </div>
            <p className="mt-1 text-xs text-stone-500">
              Inclusive of all taxes · Transparent pricing
            </p>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <Spec label="Metal" value={product.metal} />
            {product.purity && <Spec label="Purity" value={product.purity} />}
            {product.weightGrams != null && (
              <Spec label="Weight" value={`${product.weightGrams} g`} />
            )}
            {product.occasion.map((o) => (
              <Spec key={o} label="Occasion" value={o} />
            ))}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-stone-700">
            {product.longDescription}
          </p>

          <ul className="mt-4 space-y-2">
            {product.highlights.map((h) => (
              <li
                key={h}
                className="flex items-start gap-2 text-sm text-stone-700"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                {h}
              </li>
            ))}
          </ul>

          <p
            className={`mt-5 text-sm font-medium ${
              product.inStock ? "text-emerald-700" : "text-rose-600"
            }`}
          >
            {product.inStock
              ? `In stock (${product.stockCount} left)`
              : "Out of stock"}
          </p>

          <div className="mt-5">
            <AddToCartButton productId={product.id} large />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3 rounded-xl bg-stone-100 p-4">
            <div className="text-center">
              <Truck className="mx-auto h-5 w-5 text-amber-700" />
              <p className="mt-1 text-[11px] font-medium text-stone-700">
                Free shipping*
              </p>
            </div>
            <div className="text-center">
              <RefreshCw className="mx-auto h-5 w-5 text-amber-700" />
              <p className="mt-1 text-[11px] font-medium text-stone-700">
                30-day exchange
              </p>
            </div>
            <div className="text-center">
              <Shield className="mx-auto h-5 w-5 text-amber-700" />
              <p className="mt-1 text-[11px] font-medium text-stone-700">
                Insured delivery
              </p>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="font-serif text-xl font-bold text-stone-900 sm:text-2xl">
            Customers also viewed
          </h2>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Spec({ label, value }: { label: string; value: string }) {
  return (
    <span className="rounded-full border border-stone-200 bg-white px-3 py-1 text-xs text-stone-700">
      <span className="text-stone-400">{label}: </span>
      <span className="font-medium">{value}</span>
    </span>
  );
}
