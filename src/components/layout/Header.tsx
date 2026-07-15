"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import {
  Search,
  ShoppingCart,
  Menu,
  X,
  MapPin,
  User,
  Heart,
  Phone,
} from "lucide-react";
import { categories } from "@/lib/products";
import { useCart } from "@/store/cart";
import clsx from "clsx";

export function Header() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const itemCount = useCart((s) => s.itemCount());

  useEffect(() => setMounted(true), []);

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    if (q) router.push(`/search?q=${encodeURIComponent(q)}`);
    else router.push("/products");
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Top promo bar */}
      <div className="bg-stone-900 text-center text-xs text-amber-100 sm:text-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-4 gap-y-1 px-3 py-1.5">
          <span>✦ Free insured shipping on orders above ₹2,999</span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">BIS Hallmarked · 30-day exchange</span>
          <span className="hidden md:inline">·</span>
          <a
            href="tel:+919999900000"
            className="inline-flex items-center gap-1 hover:text-white"
          >
            <Phone className="h-3 w-3" /> +91 99999 00000
          </a>
        </div>
      </div>

      {/* Main header */}
      <div className="bg-[#131921] text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-2.5 sm:gap-4 sm:px-4">
          <button
            type="button"
            className="rounded p-1.5 hover:bg-white/10 lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>

          <Link href="/" className="flex shrink-0 flex-col leading-none">
            <span className="font-serif text-xl font-bold tracking-tight text-amber-300 sm:text-2xl">
              JN Jewellers
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-stone-400 sm:block">
              jnjewellers.com
            </span>
          </Link>

          <div className="hidden items-start gap-1 text-xs text-stone-300 md:flex">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-400" />
            <div>
              <div className="text-stone-400">Deliver to</div>
              <div className="font-semibold text-white">India</div>
            </div>
          </div>

          <form onSubmit={onSearch} className="flex min-w-0 flex-1">
            <div className="flex w-full overflow-hidden rounded-lg focus-within:ring-2 focus-within:ring-amber-400">
              <select
                className="hidden border-r border-stone-300 bg-stone-100 px-2 text-xs text-stone-700 sm:block"
                defaultValue=""
                onChange={(e) => {
                  if (e.target.value)
                    router.push(`/category/${e.target.value}`);
                }}
                aria-label="Category"
              >
                <option value="">All</option>
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>
                    {c.name}
                  </option>
                ))}
              </select>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search gold, diamond, rings, mangalsutra..."
                className="min-w-0 flex-1 px-3 py-2.5 text-sm text-stone-900 outline-none"
              />
              <button
                type="submit"
                className="bg-amber-400 px-3 text-stone-900 hover:bg-amber-300 sm:px-4"
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>
            </div>
          </form>

          <Link
            href="/account"
            className="hidden flex-col text-xs leading-tight hover:text-amber-200 lg:flex"
          >
            <span className="text-stone-400">Hello, Guest</span>
            <span className="flex items-center gap-1 font-semibold">
              <User className="h-3.5 w-3.5" /> Account
            </span>
          </Link>

          <Link
            href="/wishlist"
            className="hidden items-center gap-1 text-xs font-semibold hover:text-amber-200 sm:flex"
          >
            <Heart className="h-5 w-5" />
            <span className="hidden xl:inline">Wishlist</span>
          </Link>

          <Link
            href="/cart"
            className="relative flex items-end gap-1 rounded px-1 py-0.5 hover:text-amber-200"
          >
            <div className="relative">
              <ShoppingCart className="h-7 w-7" />
              {mounted && itemCount > 0 && (
                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-400 px-1 text-xs font-bold text-stone-900">
                  {itemCount}
                </span>
              )}
            </div>
            <span className="hidden text-sm font-semibold sm:inline">Cart</span>
          </Link>
        </div>
      </div>

      {/* Category nav */}
      <nav className="bg-[#232f3e] text-sm text-white">
        <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-3 py-2 sm:px-4">
          <Link
            href="/products"
            className="shrink-0 rounded px-2.5 py-1 font-medium hover:outline hover:outline-1"
          >
            All Jewellery
          </Link>
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="shrink-0 rounded px-2.5 py-1 hover:outline hover:outline-1"
            >
              {c.name}
            </Link>
          ))}
          <Link
            href="/products?sort=discount"
            className="shrink-0 rounded px-2.5 py-1 font-medium text-amber-300 hover:outline hover:outline-1"
          >
            Today&apos;s Deals
          </Link>
          <Link
            href="/products?sort=newest"
            className="shrink-0 rounded px-2.5 py-1 hover:outline hover:outline-1"
          >
            New Arrivals
          </Link>
          <Link
            href="/about"
            className="shrink-0 rounded px-2.5 py-1 hover:outline hover:outline-1"
          >
            About
          </Link>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={clsx(
          "border-b border-stone-200 bg-white lg:hidden",
          mobileOpen ? "block" : "hidden"
        )}
      >
        <div className="space-y-1 px-4 py-3">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              onClick={() => setMobileOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-stone-800 hover:bg-amber-50"
            >
              {c.name}
            </Link>
          ))}
          <Link
            href="/products"
            onClick={() => setMobileOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-amber-800 hover:bg-amber-50"
          >
            Browse all products
          </Link>
        </div>
      </div>
    </header>
  );
}
