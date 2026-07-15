"use client";

import Link from "next/link";
import { useCart } from "@/store/cart";
import { getProductById } from "@/lib/products";
import { formatINR } from "@/lib/format";
import { ProductImage } from "@/components/ui/ProductImage";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useEffect, useState } from "react";

export default function CartPage() {
  const { items, setQuantity, removeItem, subtotal, mrpTotal } = useCart();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 text-center text-stone-500">
        Loading cart…
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <ShoppingBag className="mx-auto h-16 w-16 text-stone-300" />
        <h1 className="mt-4 font-serif text-2xl font-bold text-stone-900">
          Your cart is empty
        </h1>
        <p className="mt-2 text-sm text-stone-500">
          Discover certified jewellery and add pieces you love.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-stone-900 hover:bg-amber-300"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  const sub = subtotal();
  const mrp = mrpTotal();
  const savings = mrp - sub;
  const shipping = sub >= 2999 ? 0 : 99;
  const total = sub + shipping;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <h1 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
        Shopping Cart
      </h1>
      <p className="mt-1 text-sm text-stone-500">
        {items.reduce((s, i) => s + i.quantity, 0)} item(s)
      </p>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_340px]">
        <div className="space-y-3">
          {items.map((item) => {
            const product = getProductById(item.productId);
            if (!product) return null;
            return (
              <div
                key={item.productId}
                className="flex gap-4 rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
              >
                <Link
                  href={`/products/${product.slug}`}
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-lg"
                >
                  <ProductImage
                    name={product.name}
                    categorySlug={product.categorySlug}
                    gradient={product.imageGradient}
                    className="h-full w-full"
                  />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/products/${product.slug}`}
                    className="font-medium text-stone-900 hover:text-amber-900"
                  >
                    {product.name}
                  </Link>
                  <p className="text-xs text-stone-500">{product.brand}</p>
                  <p className="mt-1 text-sm font-bold text-stone-900">
                    {formatINR(product.price)}
                    {product.mrp > product.price && (
                      <span className="ml-2 text-xs font-normal text-stone-400 line-through">
                        {formatINR(product.mrp)}
                      </span>
                    )}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-3">
                    <div className="inline-flex items-center rounded-lg border border-stone-300">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          setQuantity(item.productId, item.quantity - 1)
                        }
                        className="p-2 hover:bg-stone-50"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          setQuantity(item.productId, item.quantity + 1)
                        }
                        className="p-2 hover:bg-stone-50"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Remove
                    </button>
                  </div>
                </div>
                <div className="hidden text-right text-sm font-bold text-stone-900 sm:block">
                  {formatINR(product.price * item.quantity)}
                </div>
              </div>
            );
          })}
        </div>

        <aside className="h-fit rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-bold uppercase tracking-wide text-stone-800">
            Order summary
          </h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <dt className="text-stone-600">Subtotal (MRP)</dt>
              <dd>{formatINR(mrp)}</dd>
            </div>
            <div className="flex justify-between text-emerald-700">
              <dt>Discount</dt>
              <dd>−{formatINR(savings)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-stone-600">Shipping</dt>
              <dd>
                {shipping === 0 ? (
                  <span className="text-emerald-700">FREE</span>
                ) : (
                  formatINR(shipping)
                )}
              </dd>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-stone-500">
                Add {formatINR(2999 - sub)} more for free shipping
              </p>
            )}
            <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-bold">
              <dt>Total</dt>
              <dd>{formatINR(total)}</dd>
            </div>
          </dl>
          <Link
            href="/checkout"
            className="mt-5 flex w-full items-center justify-center rounded-lg bg-orange-500 py-3 text-sm font-bold text-white hover:bg-orange-400"
          >
            Proceed to Checkout
          </Link>
          <Link
            href="/products"
            className="mt-2 flex w-full items-center justify-center py-2 text-sm font-medium text-amber-800 hover:underline"
          >
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
