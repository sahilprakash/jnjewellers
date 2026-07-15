import Link from "next/link";
import { categories } from "@/lib/products";

export function Footer() {
  return (
    <footer className="mt-auto bg-[#131921] text-stone-300">
      <a
        href="#top"
        className="block bg-[#37475a] py-3 text-center text-sm font-medium text-white hover:bg-[#485769]"
      >
        Back to top
      </a>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <h3 className="mb-3 font-semibold text-white">Get to Know Us</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/about" className="hover:underline">
                About JN Jewellers
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline">
                Contact Us
              </Link>
            </li>
            <li>
              <span className="text-stone-500">Careers (coming soon)</span>
            </li>
            <li>
              <span className="text-stone-500">Press</span>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-white">Shop by Category</h3>
          <ul className="space-y-2 text-sm">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/category/${c.slug}`} className="hover:underline">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-white">Customer Service</h3>
          <ul className="space-y-2 text-sm">
            <li>30-day easy exchange</li>
            <li>Free shipping over ₹2,999</li>
            <li>Insured delivery pan-India</li>
            <li>Lifetime polish (select designs)</li>
            <li>
              <a href="mailto:hello@jnjewellers.com" className="hover:underline">
                hello@jnjewellers.com
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-semibold text-white">Trust & Certification</h3>
          <ul className="space-y-2 text-sm">
            <li>BIS Hallmarked gold & silver</li>
            <li>IGI / GIA diamond certification</li>
            <li>Secure payments (UPI, cards, netbanking)</li>
            <li>Transparent making charges</li>
            <li>Buyback & exchange policy</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-stone-700 py-6 text-center">
        <p className="font-serif text-2xl font-bold text-amber-300">JN Jewellers</p>
        <p className="mt-1 text-xs text-stone-500">
          jnjewellers.com · Crafted with care · © {new Date().getFullYear()} JN
          Jewellers. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
