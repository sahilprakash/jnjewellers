"use client";

import Link from "next/link";
import { ShoppingCart, Check } from "lucide-react";
import { useState } from "react";
import type { Product } from "@/lib/types";
import { formatINR, formatNumber } from "@/lib/format";
import { StarRating } from "@/components/ui/StarRating";
import { ProductImage } from "@/components/ui/ProductImage";
import { useCart } from "@/store/cart";

export function ProductCard({ product }: { product: Product }) {
  const addItem = useCart((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product.id);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
    >
      <div className="relative aspect-square overflow-hidden">
        <ProductImage
          name={product.name}
          categorySlug={product.categorySlug}
          gradient={product.imageGradient}
          className="h-full w-full transition duration-300 group-hover:scale-105"
        />
        <div className="absolute left-2 top-2 flex flex-col gap-1">
          {product.discountPercent >= 10 && (
            <span className="rounded bg-rose-600 px-1.5 py-0.5 text-[11px] font-bold text-white">
              {product.discountPercent}% OFF
            </span>
          )}
          {product.isBestseller && (
            <span className="rounded bg-amber-600 px-1.5 py-0.5 text-[11px] font-semibold text-white">
              Bestseller
            </span>
          )}
          {product.isNew && (
            <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[11px] font-semibold text-white">
              New
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-1.5 p-3">
        <p className="text-xs font-medium uppercase tracking-wide text-stone-500">
          {product.brand}
        </p>
        <h3 className="line-clamp-2 text-sm font-medium leading-snug text-stone-900 group-hover:text-amber-900">
          {product.name}
        </h3>
        <div className="flex items-center gap-1.5">
          <StarRating rating={product.rating} />
          <span className="text-xs text-stone-500">
            ({formatNumber(product.reviewCount)})
          </span>
        </div>
        <div className="mt-1 flex flex-wrap items-baseline gap-1.5">
          <span className="text-lg font-bold text-stone-900">
            {formatINR(product.price)}
          </span>
          {product.mrp > product.price && (
            <>
              <span className="text-sm text-stone-400 line-through">
                {formatINR(product.mrp)}
              </span>
              <span className="text-xs font-semibold text-emerald-700">
                {product.discountPercent}% off
              </span>
            </>
          )}
        </div>
        {product.isCertified && (
          <p className="text-[11px] text-stone-500">✓ Certified & hallmarked</p>
        )}
        <button
          type="button"
          onClick={handleAdd}
          className="mt-auto flex w-full items-center justify-center gap-2 rounded-lg bg-amber-500 px-3 py-2 text-sm font-semibold text-stone-900 transition hover:bg-amber-400 active:scale-[0.98]"
        >
          {added ? (
            <>
              <Check className="h-4 w-4" /> Added
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" /> Add to Cart
            </>
          )}
        </button>
      </div>
    </Link>
  );
}
