import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about JN Jewellers — certified jewellery, transparent pricing, and marketplace-easy shopping on jnjewellers.com.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="font-serif text-3xl font-bold text-stone-900 sm:text-4xl">
        About JN Jewellers
      </h1>
      <p className="mt-4 text-stone-600 leading-relaxed">
        JN Jewellers brings the trust of a traditional goldsmith together with
        the convenience of a modern marketplace. On{" "}
        <strong>jnjewellers.com</strong> you can browse thousands of designs
        with Amazon/Flipkart-style filters, ratings, deals, and checkout — while
        every gold and silver piece is BIS hallmarked and diamonds come with
        certification.
      </p>
      <h2 className="mt-8 font-serif text-xl font-bold text-stone-900">
        What we stand for
      </h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-stone-600">
        <li>Assured purity — BIS hallmark & diamond certificates</li>
        <li>Transparent pricing — no hidden making charges surprises</li>
        <li>Pan-India insured delivery</li>
        <li>30-day easy exchange on eligible designs</li>
        <li>Scalable platform ready for catalogue growth & payments</li>
      </ul>
      <Link
        href="/products"
        className="mt-8 inline-flex rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-bold text-stone-900 hover:bg-amber-300"
      >
        Explore the collection
      </Link>
    </div>
  );
}
