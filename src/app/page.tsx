import Link from "next/link";
import {
  categories,
  getBestsellers,
  getNewArrivals,
  products,
} from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";
import { formatINR } from "@/lib/format";
import {
  ShieldCheck,
  Truck,
  RefreshCw,
  BadgeCheck,
  Sparkles,
  ArrowRight,
} from "lucide-react";

export default function HomePage() {
  const bestsellers = getBestsellers(8);
  const newArrivals = getNewArrivals(4);
  const deal = products.reduce((a, b) =>
    a.discountPercent >= b.discountPercent ? a : b
  );

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#131921] via-[#1a2332] to-[#2c1810]">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute left-1/4 top-0 h-64 w-64 rounded-full bg-amber-400 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-48 w-48 rounded-full bg-rose-400 blur-3xl" />
        </div>
        <div className="relative mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:py-16 lg:grid-cols-2 lg:items-center lg:py-20">
          <div className="text-white">
            <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-amber-200">
              <Sparkles className="h-3.5 w-3.5" />
              Trusted jewellery marketplace
            </p>
            <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Shine brighter with{" "}
              <span className="text-amber-300">JN Jewellers</span>
            </h1>
            <p className="mt-4 max-w-xl text-base text-stone-300 sm:text-lg">
              Discover BIS-hallmarked gold, certified diamonds, and silver
              pieces — shop like Flipkart, trust like a family jeweller. Free
              insured shipping, easy exchange, transparent pricing.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-amber-400 px-6 py-3 text-sm font-bold text-stone-900 hover:bg-amber-300"
              >
                Shop all jewellery <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/category/rings"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                Explore rings
              </Link>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8 text-center sm:text-left">
              <div>
                <dt className="text-2xl font-bold text-amber-300">
                  {products.length}+
                </dt>
                <dd className="text-xs text-stone-400">Curated designs</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold text-amber-300">100%</dt>
                <dd className="text-xs text-stone-400">Certified metals</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold text-amber-300">Pan-India</dt>
                <dd className="text-xs text-stone-400">Insured delivery</dd>
              </div>
            </dl>
          </div>

          <div className="relative">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <p className="text-xs font-semibold uppercase tracking-wider text-amber-300">
                Deal of the day
              </p>
              <h2 className="mt-2 font-serif text-2xl font-semibold text-white">
                {deal.name}
              </h2>
              <p className="mt-1 text-sm text-stone-400">{deal.brand}</p>
              <div className="mt-4 flex flex-wrap items-baseline gap-2">
                <span className="text-3xl font-bold text-white">
                  {formatINR(deal.price)}
                </span>
                <span className="text-stone-500 line-through">
                  {formatINR(deal.mrp)}
                </span>
                <span className="rounded bg-rose-600 px-2 py-0.5 text-xs font-bold text-white">
                  {deal.discountPercent}% OFF
                </span>
              </div>
              <Link
                href={`/products/${deal.slug}`}
                className="mt-6 inline-flex w-full items-center justify-center rounded-lg bg-orange-500 py-3 text-sm font-bold text-white hover:bg-orange-400"
              >
                Grab this deal
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-b border-stone-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:grid-cols-4">
          {[
            {
              icon: ShieldCheck,
              title: "BIS Hallmarked",
              desc: "Assured purity",
            },
            {
              icon: Truck,
              title: "Free Shipping",
              desc: "Orders ₹2,999+",
            },
            {
              icon: RefreshCw,
              title: "30-Day Exchange",
              desc: "Hassle-free returns",
            },
            {
              icon: BadgeCheck,
              title: "Certified Diamonds",
              desc: "IGI / GIA reports",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3">
              <div className="rounded-lg bg-amber-50 p-2 text-amber-700">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-stone-900">{title}</p>
                <p className="text-xs text-stone-500">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
              Shop by category
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              Find the perfect piece for every occasion
            </p>
          </div>
          <Link
            href="/products"
            className="hidden text-sm font-semibold text-amber-800 hover:underline sm:block"
          >
            View all →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="group overflow-hidden rounded-xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
            >
              <div
                className={`flex aspect-square items-center justify-center bg-gradient-to-br ${c.imageGradient}`}
              >
                <span className="font-serif text-3xl text-amber-900/30 transition group-hover:scale-110">
                  {c.name.charAt(0)}
                </span>
              </div>
              <div className="p-3 text-center">
                <p className="text-sm font-semibold text-stone-900">{c.name}</p>
                <p className="text-xs text-stone-500">
                  {c.productCount} products
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Bestsellers */}
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
                Bestsellers
              </h2>
              <p className="mt-1 text-sm text-stone-500">
                Loved by thousands of customers across India
              </p>
            </div>
            <Link
              href="/products?sort=relevance"
              className="text-sm font-semibold text-amber-800 hover:underline"
            >
              See more →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4">
            {bestsellers.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="mx-auto max-w-7xl px-4 py-8">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-rose-900 via-amber-800 to-amber-600 px-6 py-10 text-white sm:px-10">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-200">
              Bridal collection
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
              Wedding jewellery that tells your story
            </h2>
            <p className="mt-3 text-sm text-amber-50/90">
              From temple necklaces to modern mangalsutras — curated sets for
              every ritual and reception.
            </p>
            <Link
              href="/category/mangalsutra"
              className="mt-6 inline-flex rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-amber-900 hover:bg-amber-50"
            >
              Explore bridal
            </Link>
          </div>
        </div>
      </section>

      {/* New arrivals */}
      {newArrivals.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-12">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h2 className="font-serif text-2xl font-bold text-stone-900 sm:text-3xl">
                New arrivals
              </h2>
              <p className="mt-1 text-sm text-stone-500">
                Fresh designs, just dropped
              </p>
            </div>
            <Link
              href="/products?sort=newest"
              className="text-sm font-semibold text-amber-800 hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
            {newArrivals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="border-t border-stone-200 bg-stone-100 py-12">
        <div className="mx-auto max-w-3xl px-4 text-center">
          <h2 className="font-serif text-2xl font-bold text-stone-900">
            Need help choosing?
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            Our jewellery consultants are available 10 AM – 8 PM IST. Or browse
            by budget and metal with smart filters — just like Amazon &
            Flipkart.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/products"
              className="rounded-lg bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-stone-800"
            >
              Start shopping
            </Link>
            <Link
              href="/contact"
              className="rounded-lg border border-stone-300 bg-white px-5 py-2.5 text-sm font-semibold text-stone-800 hover:bg-stone-50"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
